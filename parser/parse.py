#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
БЕЗЛИМИТ — парсер бесплатных ИИ-сервисов.

Что делает:
  1. Берёт курируемый каталог из catalog.json (описания, лимиты, подвохи).
  2. Ходит в живые источники и вытаскивает актуальные бесплатные модели:
       - OpenRouter  -> https://openrouter.ai/api/v1/models   (все, у кого цена 0/0)
       - OpenCode Zen -> https://opencode.ai/zen/v1/models     (все, у кого cost = 0)
  3. Проверяет доступность сайтов из каталога (HTTP-статус, параллельно).
  4. Собирает всё в data/services.json и data/services.js (для открытия без сервера).

Запуск:
    python parser/parse.py
    python parser/parse.py --offline        # без сети: только каталог
    python parser/parse.py --no-status      # без проверки доступности сайтов

Зависимостей нет — только стандартная библиотека Python 3.9+.
"""

from __future__ import annotations

import argparse
import concurrent.futures
import datetime as dt
import json
import sys
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CATALOG_PATH = Path(__file__).resolve().parent / "catalog.json"
DATA_DIR = ROOT / "data"

OPENROUTER_URL = "https://openrouter.ai/api/v1/models"
ZEN_URL = "https://opencode.ai/zen/v1/models"
USER_AGENT = "BezlimitCatalog/1.0 (+local research script)"
TIMEOUT = 25

try:  # чтобы русский текст не ломал консоль Windows
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")
except Exception:  # pragma: no cover
    pass


# --------------------------------------------------------------------------- #
#  Сеть
# --------------------------------------------------------------------------- #
def fetch_json(url: str, timeout: int = TIMEOUT):
    """GET JSON с разумными заголовками. Возвращает (data, error)."""
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": USER_AGENT,
            "Accept": "application/json",
            "Accept-Language": "en-US,en;q=0.8",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            raw = resp.read()
        return json.loads(raw.decode("utf-8", errors="replace")), None
    except Exception as exc:  # noqa: BLE001 — парсер не должен падать целиком
        return None, f"{type(exc).__name__}: {exc}"


def http_status(url: str, timeout: int = 10):
    """Проверяет, отвечает ли сайт. Возвращает код ответа или None."""
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) BezlimitBot/1.0",
            "Accept": "text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            resp.read(256)
            return resp.status
    except urllib.error.HTTPError as exc:
        return exc.code
    except Exception:  # noqa: BLE001
        return None


# --------------------------------------------------------------------------- #
#  Источники бесплатных моделей
# --------------------------------------------------------------------------- #
def _price(value) -> float:
    try:
        return float(value)
    except (TypeError, ValueError):
        return 1.0


def parse_openrouter(payload: dict) -> list[dict]:
    """Оставляет только текстовые модели с нулевой ценой входа и выхода."""
    models = []
    for m in payload.get("data", []):
        pricing = m.get("pricing") or {}
        if _price(pricing.get("prompt")) != 0.0 or _price(pricing.get("completion")) != 0.0:
            continue
        # у некоторых моделей есть отдельная цена за запрос (например, музыкальные Lyria)
        if _price(pricing.get("request", 0)) != 0.0:
            continue
        arch = m.get("architecture") or {}
        outputs = arch.get("output_modalities") or []
        # оставляем только чисто текстовые чат-модели: без аудио и картинок на выходе
        if outputs and any(x in outputs for x in ("audio", "image")):
            continue
        mid = m.get("id", "")
        if mid == "openrouter/free":  # это роутер, а не модель
            continue
        models.append(
            {
                "id": mid,
                "name": (m.get("name") or mid).replace(" (free)", "").strip(),
                "provider": mid.split("/")[0] if "/" in mid else mid,
                "context": m.get("context_length"),
            }
        )
    models.sort(key=lambda x: (-(x["context"] or 0), x["id"]))
    return models


def parse_zen(payload: dict) -> list[dict]:
    """Бесплатные модели из каталога OpenCode Zen (cost.text.input/output == 0)."""
    models = []
    for m in payload.get("data", []):
        if m.get("type") not in (None, "chat"):
            continue
        text = ((m.get("cost") or {}).get("text")) or {}
        inp = text.get("input") or {}
        out = text.get("output") or {}
        if _price(inp.get("price")) != 0.0 or _price(out.get("price")) != 0.0:
            continue
        caps = m.get("capabilities") or {}
        models.append(
            {
                "id": m.get("id", ""),
                "name": m.get("name") or m.get("id", ""),
                "context": (m.get("limit") or {}).get("context"),
                "tools": bool((caps.get("tools") or {}).get("supported")),
                "open_weights": bool(m.get("open_weights")),
            }
        )
    models.sort(key=lambda x: (-(x["context"] or 0), x["id"]))
    return models


def collect_live(offline: bool) -> dict:
    now = dt.datetime.now().astimezone().isoformat(timespec="seconds")
    live = {
        "openrouter": {"ok": False, "count": 0, "models": [], "source": OPENROUTER_URL, "fetchedAt": None, "error": None},
        "opencodeZen": {"ok": False, "count": 0, "models": [], "source": ZEN_URL, "fetchedAt": None, "error": None},
    }
    if offline:
        for key in live:
            live[key]["error"] = "offline mode"
        return live

    data, err = fetch_json(OPENROUTER_URL)
    if data:
        models = parse_openrouter(data)
        live["openrouter"].update(ok=True, count=len(models), models=models, fetchedAt=now)
    else:
        live["openrouter"]["error"] = err

    data, err = fetch_json(ZEN_URL)
    if data:
        models = parse_zen(data)
        live["opencodeZen"].update(ok=True, count=len(models), models=models, fetchedAt=now)
    else:
        live["opencodeZen"]["error"] = err

    return live


def collect_status(services: list[dict], offline: bool) -> dict:
    if offline:
        return {}
    result: dict[str, int | None] = {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=10) as pool:
        futures = {pool.submit(http_status, s["url"]): s["id"] for s in services}
        for fut in concurrent.futures.as_completed(futures):
            sid = futures[fut]
            try:
                result[sid] = fut.result()
            except Exception:  # noqa: BLE001
                result[sid] = None
    return result


# --------------------------------------------------------------------------- #
#  Сборка и запись
# --------------------------------------------------------------------------- #
def build(args) -> dict:
    catalog = json.loads(CATALOG_PATH.read_text(encoding="utf-8"))
    services = catalog.get("services", [])
    live = collect_live(args.offline)
    status = collect_status(services, args.offline or args.no_status)

    online = sum(1 for v in status.values() if v and v < 400)
    stats = {
        "services": len(services),
        "categories": len(catalog.get("categories", [])),
        "noCard": sum(1 for s in services if s.get("noCard")),
        "noSignup": sum(1 for s in services if s.get("noSignup")),
        "featured": sum(1 for s in services if s.get("featured")),
        "openrouterFree": live["openrouter"]["count"],
        "zenFree": live["opencodeZen"]["count"],
        "checkedOnline": online,
        "checkedTotal": len(status),
    }

    return attach_updates(
        {
            "generatedAt": dt.datetime.now().astimezone().isoformat(timespec="seconds"),
            "generator": "bezlimit/parser/parse.py",
            "catalog": catalog,
            "live": live,
            "status": status,
            "stats": stats,
        },
        Path(args.out_dir),
    )


def attach_updates(payload: dict, out_dir: Path) -> dict:
    """Подмешивает данные бота (data/updates.json), если он уже запускался."""
    updates_path = out_dir / "updates.json"
    if updates_path.exists():
        try:
            payload["updates"] = json.loads(updates_path.read_text(encoding="utf-8"))
        except Exception as exc:  # noqa: BLE001 — битый updates.json не должен ломать парсер
            print(f"  ! updates.json пропущен: {exc}", file=sys.stderr)
    return payload


def write_outputs(payload: dict, out_dir: Path) -> tuple[Path, Path]:
    out_dir.mkdir(parents=True, exist_ok=True)
    json_path = out_dir / "services.json"
    js_path = out_dir / "services.js"
    text = json.dumps(payload, ensure_ascii=False, indent=2)
    json_path.write_text(text, encoding="utf-8")
    js_path.write_text(
        "/* Сгенерировано parser/parse.py — не редактируй вручную. */\n"
        "window.BEZLIMIT_DATA = " + text + ";\n",
        encoding="utf-8",
    )
    return json_path, js_path


def main() -> int:
    ap = argparse.ArgumentParser(description="Парсер бесплатных ИИ-сервисов (БЕЗЛИМИТ)")
    ap.add_argument("--offline", action="store_true", help="не ходить в сеть, собрать только каталог")
    ap.add_argument("--no-status", action="store_true", help="не проверять доступность сайтов")
    ap.add_argument("--out-dir", default=str(DATA_DIR), help="куда писать services.json / services.js")
    args = ap.parse_args()

    payload = build(args)
    json_path, js_path = write_outputs(payload, Path(args.out_dir))
    st = payload["stats"]
    print("БЕЗЛИМИТ: данные собраны")
    print(f"  сервисов:            {st['services']}")
    print(f"  без карты:           {st['noCard']}")
    print(f"  без регистрации:     {st['noSignup']}")
    print(f"  OpenRouter :free:    {st['openrouterFree']}  (live: {'да' if payload['live']['openrouter']['ok'] else 'нет'})")
    print(f"  OpenCode Zen free:   {st['zenFree']}  (live: {'да' if payload['live']['opencodeZen']['ok'] else 'нет'})")
    if st["checkedTotal"]:
        print(f"  сайты отвечают:      {st['checkedOnline']} из {st['checkedTotal']}")
    print(f"  -> {json_path}")
    print(f"  -> {js_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
