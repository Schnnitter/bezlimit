#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
БЕЗЛИМИТ-бот: обходит внешние каталоги бесплатных ИИ-сервисов и ищет новое.

Что делает за один запуск:
  1. Парсит источники из bot/sources.json:
       - markdown-таблицы провайдеров (freellm-apis: сколько бесплатных моделей, карта, контекст);
       - тематические разделы awesome-списков (bullet-ссылки с описаниями);
       - при необходимости сам находит новые каталоги через GitHub Search API.
  2. Сверяет найденное с parser/catalog.json: что уже есть у нас, а что — новый кандидат.
  3. Сравнивает живой срез OpenRouter :free и OpenCode Zen free с прошлым запуском
     (новые / пропавшие бесплатные модели).
  4. Сравнивает лимиты провайдеров из таблиц и HTTP-статусы сайтов с прошлым запуском.
  5. Пишет:
       - bot/state.json      — память бота (что уже видели, история, снимок моделей);
       - data/updates.json   — лента «Что нашёл бот» для интерфейса (+ пересобирает data/services.js);
       - reports/latest.md   — человекочитаемый отчёт (+ архив reports/ГГГГ-ММ-ДД.md);
       - Issue в GitHub при --github-issue, если появилось что-то новое.

Запуск:
    python bot/discover.py
    python bot/discover.py --github-issue     # + создать Issue, если есть новое (нужен gh + GH_TOKEN)
    python bot/discover.py --offline          # без сети: только пересобрать отчёт по state.json

Зависимостей нет — только стандартная библиотека Python 3.9+.
"""

from __future__ import annotations

import argparse
import datetime as dt
import hashlib
import json
import os
import re
import subprocess
import sys
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BOT_DIR = Path(__file__).resolve().parent
SOURCES_PATH = BOT_DIR / "sources.json"
STATE_PATH = BOT_DIR / "state.json"
CATALOG_PATH = ROOT / "parser" / "catalog.json"
DATA_DIR = ROOT / "data"
UPDATES_PATH = DATA_DIR / "updates.json"
REPORTS_DIR = ROOT / "reports"
SERVICES_JSON = DATA_DIR / "services.json"

sys.path.insert(0, str(ROOT / "parser"))
import parse as catalog_parser  # noqa: E402 — переиспользуем fetch_json и парсеры моделей

try:  # чтобы русский текст не ломал консоль Windows
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")
except Exception:  # pragma: no cover
    pass

UA = "BezlimitBot/1.0 (+https://github.com; catalog discovery)"
TIMEOUT = 25
MAX_HISTORY = 80
MAX_CANDIDATES_IN_FEED = 16

HEADING_RE = re.compile(r"^##\s+(.+?)\s*$", re.M)
BULLET_RE = re.compile(r"^\s*[*\-+]\s+\[([^\]]+)\]\((https?://[^)\s]+)\)\s*(?:[-–—:]\s*)?(.*)$")
MD_LINK_RE = re.compile(r"\[([^\]]+)\]\((https?://[^)\s]+)\)")
HTML_HREF_RE = re.compile(r'href="(https?://[^"]+)"', re.I)
EMOJI_RE = re.compile("[\U0001F000-\U0001FAFF\u2600-\u27BF\uFE0F\u2B00-\u2BFF]")


def now_iso() -> str:
    return dt.datetime.now().astimezone().isoformat(timespec="seconds")


def today() -> str:
    return dt.date.today().isoformat()


# --------------------------------------------------------------------------- #
#  Текст и ссылки
# --------------------------------------------------------------------------- #
def clean_text(value: str) -> str:
    s = value or ""
    s = MD_LINK_RE.sub(r"\1", s)
    s = re.sub(r"<[^>]+>", " ", s)
    s = EMOJI_RE.sub("", s)
    s = s.replace("**", "").replace("__", "").replace("`", "").replace("&nbsp;", " ")
    s = s.replace("&amp;", "&")
    s = re.sub(r"\s+", " ", s).strip(" \t-–—:·|")
    return s


def norm_domain(url: str) -> str:
    try:
        host = urllib.parse.urlsplit(url).netloc.lower()
    except Exception:  # noqa: BLE001
        return ""
    host = host.split("@")[-1].split(":")[0]
    if host.startswith("www."):
        host = host[4:]
    return host


def origin_of(url: str) -> str:
    try:
        p = urllib.parse.urlsplit(url)
        return f"{p.scheme}://{p.netloc}"
    except Exception:  # noqa: BLE001
        return url


def is_ignored(domain: str, ignore: list[str]) -> bool:
    return any(domain == d or domain.endswith("." + d) for d in ignore)


def norm_name(value: str) -> str:
    return re.sub(r"[^a-zа-я0-9]+", " ", (value or "").lower().replace("ё", "е")).strip()


def to_int(value: str):
    digits = re.sub(r"[^\d]", "", value or "")
    return int(digits) if digits else None


def fetch_text(url: str, timeout: int = TIMEOUT):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "text/plain,text/markdown,*/*"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return resp.read().decode("utf-8", errors="replace"), None
    except Exception as exc:  # noqa: BLE001
        return None, f"{type(exc).__name__}: {exc}"


# --------------------------------------------------------------------------- #
#  Парсеры источников
# --------------------------------------------------------------------------- #
def section_blocks(md: str, targets: list[str]):
    """Возвращает куски markdown под заголовками ## , в названии которых есть target."""
    targets_l = [t.lower() for t in targets]
    matches = list(HEADING_RE.finditer(md))
    out = []
    for i, m in enumerate(matches):
        heading = m.group(1).strip()
        hl = heading.lower()
        if any(t in hl for t in targets_l):
            start = m.end()
            end = matches[i + 1].start() if i + 1 < len(matches) else len(md)
            out.append((heading, md[start:end]))
    return out


def table_desc(models_n, meta: dict) -> str:
    parts = []
    if models_n is not None:
        parts.append(f"{models_n} бесплатных моделей")
    if meta.get("card"):
        parts.append(f"карта: {meta['card'].lower()}")
    if meta.get("context"):
        parts.append(f"контекст {meta['context']}")
    if meta.get("modalities"):
        parts.append(meta["modalities"])
    return " · ".join(parts)


def parse_table(md: str, source_id: str) -> list[dict]:
    """Ищет markdown-таблицы с колонками Provider / * Models и превращает строки в записи."""
    lines = md.splitlines()
    entries: list[dict] = []
    i = 0
    while i < len(lines):
        line = lines[i].strip()
        sep = lines[i + 1].strip() if i + 1 < len(lines) else ""
        if line.startswith("|") and re.match(r"^\|[\s:|-]+\|$", sep):
            header = [c.strip() for c in line.strip("|").split("|")]
            hl = [h.lower() for h in header]
            j = i + 2
            rows = []
            while j < len(lines) and lines[j].strip().startswith("|"):
                rows.append(lines[j].strip())
                j += 1
            i = j

            k_name = next((k for k, h in enumerate(hl) if "provider" in h), None)
            k_models = next(
                (k for k, h in enumerate(hl) if re.search(r"\bfree\s+models?\b", h) and "best" not in h),
                None,
            )
            if k_name is None or k_models is None:
                continue
            k_card = next((k for k, h in enumerate(hl) if "card" in h), None)
            k_ctx = next((k for k, h in enumerate(hl) if "context" in h), None)
            k_mod = next((k for k, h in enumerate(hl) if "modalit" in h), None)

            for row in rows:
                cells = [c.strip() for c in row.strip("|").split("|")]
                if len(cells) <= max(k_name, k_models):
                    continue
                # в колонке «Free Models» должно стоять число, а не ссылка/текст
                if not re.fullmatch(r"[\d\s,]+", clean_text(cells[k_models])):
                    continue
                raw_name = cells[k_name].strip()
                name = clean_text(raw_name)
                if not name or name.lower() == "provider":
                    continue
                nm = MD_LINK_RE.search(raw_name)
                href = HTML_HREF_RE.search(row) or MD_LINK_RE.search(row)
                url = nm.group(2) if nm else (href.group(1) if href else "")
                if not url:
                    continue
                if nm:
                    name = clean_text(nm.group(1))
                meta: dict = {}
                if k_card is not None and k_card < len(cells):
                    meta["card"] = clean_text(cells[k_card])
                if k_ctx is not None and k_ctx < len(cells):
                    meta["context"] = clean_text(cells[k_ctx])
                if k_mod is not None and k_mod < len(cells):
                    meta["modalities"] = clean_text(cells[k_mod])
                models_n = to_int(cells[k_models])
                entries.append(
                    {
                        "name": name,
                        "url": origin_of(url),
                        "desc": table_desc(models_n, meta),
                        "meta": {"freeModels": models_n, **meta},
                        "source": source_id,
                    }
                )
        else:
            i += 1
    return entries


def parse_bullets(md: str, targets: list[str] | None, source_id: str) -> list[dict]:
    """Bullet-ссылки вида `* [Name](url) - описание` из указанных разделов (или со всего файла)."""
    if targets is None:
        blocks = [("", md)]
    else:
        blocks = section_blocks(md, targets)
    entries: list[dict] = []
    seen = set()
    for _heading, body in blocks:
        for line in body.splitlines():
            m = BULLET_RE.match(line)
            if not m:
                continue
            name = clean_text(m.group(1))
            url = m.group(2).strip()
            if not name or not url:
                continue
            desc = clean_text(m.group(3))[:240]
            key = (name.lower(), norm_domain(url))
            if key in seen:
                continue
            seen.add(key)
            entries.append({"name": name, "url": url, "desc": desc, "meta": {}, "source": source_id})
    return entries


def parse_h3_links(md: str, source_id: str) -> list[dict]:
    """Провайдеры, оформленные как `### [Name](url) 🇺🇸` + описание (формат awesome-free-llm-apis)."""
    entries: list[dict] = []
    matches = list(re.finditer(r"^###\s+\[([^\]]+)\]\((https?://[^)\s]+)\)[^\n]*$", md, re.M))
    for i, m in enumerate(matches):
        name = clean_text(m.group(1))
        url = m.group(2).strip()
        if not name or not url:
            continue
        start = m.end()
        end = matches[i + 1].start() if i + 1 < len(matches) else len(md)
        desc = ""
        for line in md[start:end].splitlines():
            l = line.strip()
            if not l or l.startswith("|") or l.startswith("#") or l.startswith("```") or l.startswith("Base URL"):
                continue
            desc = clean_text(l)[:220]
            break
        entries.append({"name": name, "url": url, "desc": desc, "meta": {}, "source": source_id})
    return entries


def resolve_url(url: str, timeout: int = 8) -> str:
    """Пытается развернуть короткий/редиректный URL до конечного адреса."""
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "text/html,*/*"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            final = resp.geturl()
            resp.read(64)
            return final or url
    except Exception:  # noqa: BLE001
        return url


def resolve_entries(entries: list[dict], workers: int = 8) -> None:
    """Разворачивает редиректы у ссылок (например, go.manifest.build → сайт провайдера)."""
    import concurrent.futures

    def job(e: dict):
        e["url"] = resolve_url(e["url"])

    with concurrent.futures.ThreadPoolExecutor(max_workers=workers) as pool:
        list(pool.map(job, entries))


def parse_entries(kind: str, md: str, source: dict, ai_keywords: list[str]) -> list[dict]:
    sid = source["id"]
    if kind == "table":
        entries = parse_table(md, sid)
    elif kind == "sections":
        entries = parse_bullets(md, source.get("sections") or [], sid)
    elif kind == "h3links":
        entries = parse_h3_links(md, sid)
        if source.get("resolve", True):
            resolve_entries(entries)
    elif kind == "auto":
        entries = parse_bullets(md, None, sid)
        entries = [e for e in entries if looks_ai(e, ai_keywords)][:120]
    else:
        entries = []
    return entries


AI_RE_CACHE: dict[str, re.Pattern] = {}


def looks_ai(entry: dict, keywords: list[str]) -> bool:
    hay = (entry["name"] + " " + entry.get("desc", "")).lower()
    for kw in keywords:
        if kw not in AI_RE_CACHE:
            AI_RE_CACHE[kw] = re.compile(r"(?<![a-zа-я0-9])" + re.escape(kw) + r"(?![a-zа-я0-9])")
        if AI_RE_CACHE[kw].search(hay):
            return True
    return False


# --------------------------------------------------------------------------- #
#  Сопоставление с нашим каталогом
# --------------------------------------------------------------------------- #
def build_matchers(catalog: dict):
    domain_map: dict[str, list[str]] = {}
    for s in catalog.get("services", []):
        d = norm_domain(s["url"])
        if d and d not in ("github.com", "gitlab.com"):
            domain_map.setdefault(d, []).append(s["id"])
    names = [(s["id"], norm_name(s["name"])) for s in catalog.get("services", [])]
    return domain_map, names


def match_catalog(entry: dict, domain_map: dict, names: list) -> str | None:
    d = entry["domain"]
    if d in domain_map:
        return domain_map[d][0]
    if d == "github.com":
        path = urllib.parse.urlsplit(entry["url"]).path.lower().strip("/")
        if path.startswith("qwenlm/qwen-code"):
            return "qwen-code"
        if path.startswith("kilo-org/kilocode") or path.startswith("kilocode"):
            return "kilo-code"
        return None
    n = norm_name(entry["name"])
    if not n:
        return None
    nt = set(n.split())
    for sid, sn in names:
        if not sn:
            continue
        if n == sn:
            return sid
        if len(n) >= 5 and len(sn) >= 5 and (n.startswith(sn) or sn.startswith(n)):
            return sid
        st = set(sn.split())
        if nt and st:
            inter = len(nt & st)
            if inter >= 2 and inter / len(nt | st) >= 0.66:
                return sid
    return None


# --------------------------------------------------------------------------- #
#  Состояние
# --------------------------------------------------------------------------- #
def load_state() -> dict:
    if STATE_PATH.exists():
        try:
            state = json.loads(STATE_PATH.read_text(encoding="utf-8"))
        except Exception:  # noqa: BLE001
            state = {}
    else:
        state = {}
    state.setdefault("version", 1)
    state.setdefault("runs", 0)
    state.setdefault("lastRun", None)
    state.setdefault("lastSourceDiscovery", None)
    state.setdefault("live", {})
    state.setdefault("seen", {})
    state.setdefault("providers", {})
    state.setdefault("statuses", {})
    state.setdefault("autoSources", [])
    state.setdefault("history", [])
    state.setdefault("lastIssueFingerprint", "")
    return state


def save_state(state: dict) -> None:
    state["history"] = state["history"][-MAX_HISTORY:]
    STATE_PATH.write_text(json.dumps(state, ensure_ascii=False, indent=2), encoding="utf-8")


def add_event(state: dict, etype: str, text: str) -> None:
    state["history"].append({"at": now_iso(), "type": etype, "text": text})


# --------------------------------------------------------------------------- #
#  Автообнаружение новых каталогов через GitHub Search API
# --------------------------------------------------------------------------- #
def discover_sources(cfg: dict, state: dict, offline: bool) -> list[dict]:
    """Раз в N дней ищет на GitHub свежие awesome-каталоги и добавляет их в обход."""
    if offline:
        return []
    gs = cfg.get("github_search") or {}
    interval = int(gs.get("interval_days", 7))
    last = state.get("lastSourceDiscovery")
    if last:
        try:
            last_dt = dt.datetime.fromisoformat(last)
            if (dt.datetime.now().astimezone() - last_dt).days < interval:
                return []
        except Exception:  # noqa: BLE001
            pass

    token = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN") or ""
    known_repos = {s.get("repo", "").lower() for s in cfg.get("sources", [])}
    known_repos |= {s.get("repo", "").lower() for s in state.get("autoSources", [])}
    auto = state.get("autoSources", [])
    max_auto = int(gs.get("max_auto_sources", 8))
    max_new = int(gs.get("max_new_per_run", 2))
    min_stars = int(gs.get("min_stars", 250))
    added: list[dict] = []

    for q in gs.get("queries", []):
        if len(added) >= max_new or len(auto) >= max_auto:
            break
        url = (
            "https://api.github.com/search/repositories?q="
            + urllib.parse.quote(q)
            + "&sort=stars&order=desc&per_page=5"
        )
        headers = {"User-Agent": UA, "Accept": "application/vnd.github+json"}
        if token:
            headers["Authorization"] = "Bearer " + token
        req = urllib.request.Request(url, headers=headers)
        try:
            with urllib.request.urlopen(req, timeout=TIMEOUT) as resp:
                payload = json.loads(resp.read().decode("utf-8", errors="replace"))
        except Exception as exc:  # noqa: BLE001
            print(f"  ! GitHub search «{q}»: {exc}", file=sys.stderr)
            continue

        for item in payload.get("items", []):
            if len(added) >= max_new or len(auto) >= max_auto:
                break
            repo = item.get("full_name", "")
            if not repo or repo.lower() in known_repos:
                continue
            if item.get("fork") or item.get("archived"):
                continue
            if int(item.get("stargazers_count", 0)) < min_stars:
                continue
            branch = item.get("default_branch") or "main"
            raw = f"https://raw.githubusercontent.com/{repo}/{branch}/README.md"
            text, err = fetch_text(raw)
            if not text or len(text) < 1500:
                continue
            # отсекаем обычные приложения: берём только каталоги со списком ссылок
            bullet_links = len(re.findall(r"(?m)^\s*[-*+]\s+\[[^\]]+\]\(https?://", text))
            h3_links = len(re.findall(r"(?m)^###\s+\[[^\]]+\]\(https?://", text))
            if bullet_links < 15 and h3_links < 8:
                continue
            desc_l = ((item.get("description") or "") + " " + repo).lower()
            if not any(k in desc_l for k in ("awesome", "curated", "list", "collection", "catalog", "подборк", "free")):
                continue
            src = {
                "id": re.sub(r"[^a-z0-9]+", "-", repo.lower()).strip("-"),
                "title": repo,
                "repo": repo,
                "raw": raw,
                "home": item.get("html_url") or f"https://github.com/{repo}",
                "kind": "auto",
                "note": clean_text(item.get("description") or "")[:140],
                "addedAt": today(),
            }
            auto.append(src)
            known_repos.add(repo.lower())
            added.append(src)
            add_event(state, "source", f"Бот нашёл новый каталог для обхода: {repo} (★{item.get('stargazers_count')})")

    state["autoSources"] = auto
    state["lastSourceDiscovery"] = now_iso()
    return added


# --------------------------------------------------------------------------- #
#  Живой срез моделей
# --------------------------------------------------------------------------- #
def fetch_live_models(offline: bool):
    """Возвращает (openrouter_models, zen_models, errors). Каждый — список dict или None при ошибке."""
    if offline:
        return None, None, ["offline"]
    errors: list[str] = []

    or_models = None
    data, err = catalog_parser.fetch_json(catalog_parser.OPENROUTER_URL)
    if data:
        or_models = catalog_parser.parse_openrouter(data)
    else:
        errors.append(f"openrouter: {err}")

    zen_models = None
    data, err = catalog_parser.fetch_json(catalog_parser.ZEN_URL)
    if data:
        zen_models = catalog_parser.parse_zen(data)
    else:
        errors.append(f"opencode zen: {err}")

    return or_models, zen_models, errors


# --------------------------------------------------------------------------- #
#  Основной прогон
# --------------------------------------------------------------------------- #
def run(cfg: dict, state: dict, args) -> tuple[dict, list[str]]:
    ignore = cfg.get("ignore_domains", [])
    ai_keywords = cfg.get("ai_keywords", [])
    catalog = json.loads(CATALOG_PATH.read_text(encoding="utf-8"))
    domain_map, names = build_matchers(catalog)

    baseline = state["runs"] == 0
    state["runs"] += 1
    notes: list[str] = []

    # 1. Новые источники (GitHub Search) — добавляются к обходу
    added_sources = discover_sources(cfg, state, args.offline)
    for src in added_sources:
        notes.append(f"+ источник {src['repo']}")

    all_sources = list(cfg.get("sources", [])) + list(state.get("autoSources", []))
    source_stats: list[dict] = []
    candidates: list[dict] = []
    table_entries: list[dict] = []  # все строки таблиц провайдеров — даже те, что уже есть в каталоге
    known_hits: dict[str, list[str]] = {}

    # 2. Обход источников
    for src in all_sources:
        stat = {"id": src["id"], "title": src.get("title") or src["id"], "url": src.get("home") or src.get("raw"),
                "ok": False, "entries": 0, "newCount": 0, "error": None}
        if args.offline:
            stat["error"] = "offline"
            source_stats.append(stat)
            continue
        md, err = fetch_text(src["raw"])
        if not md:
            stat["error"] = err or "пустой ответ"
            source_stats.append(stat)
            continue
        try:
            entries = parse_entries(src.get("kind", "sections"), md, src, ai_keywords)
        except Exception as exc:  # noqa: BLE001 — один битый источник не должен ронять бота
            stat["error"] = f"parse: {exc}"
            source_stats.append(stat)
            continue
        stat["ok"] = True
        stat["entries"] = len(entries)

        for e in entries:
            domain = norm_domain(e["url"])
            if not domain or is_ignored(domain, ignore):
                continue
            e["domain"] = domain
            cid = match_catalog(e, domain_map, names)
            e["catalogId"] = cid
            if e.get("meta", {}).get("freeModels") is not None:
                table_entries.append(e)
            if cid:
                known_hits.setdefault(cid, []).append(e["name"])
                continue
            candidates.append(e)
        source_stats.append(stat)

    # дедупликация кандидатов по домену: сливаем источники
    merged: dict[str, dict] = {}
    for e in candidates:
        d = e["domain"]
        if d not in merged:
            merged[d] = dict(e)
            merged[d]["sources"] = [e["source"]]
        else:
            if e["source"] not in merged[d]["sources"]:
                merged[d]["sources"].append(e["source"])
            # описание из таблицы (с цифрами) считаем полезнее
            if e.get("meta", {}).get("freeModels") is not None and merged[d].get("meta", {}).get("freeModels") is None:
                merged[d]["desc"] = e["desc"]
                merged[d]["meta"] = e["meta"]

    candidates = list(merged.values())
    # сортировка: сначала провайдеры с числом моделей, затем по алфавиту
    candidates.sort(key=lambda x: (-(x.get("meta", {}).get("freeModels") or 0), x["name"].lower()))

    # 3. Что нового среди кандидатов
    seen = state["seen"]
    new_candidates: list[dict] = []
    for e in candidates:
        d = e["domain"]
        prev = seen.get(d)
        e["isNew"] = prev is None
        if prev is None:
            seen[d] = {
                "name": e["name"], "url": e["url"], "desc": e.get("desc", ""),
                "sources": e["sources"], "firstSeen": today(), "lastSeen": today(),
                "meta": e.get("meta", {}),
            }
            if not baseline:
                new_candidates.append(e)
        else:
            prev["lastSeen"] = today()
            prev["name"] = e["name"] or prev.get("name")
            prev["url"] = e["url"] or prev.get("url")
            if e.get("desc"):
                prev["desc"] = e["desc"]
            for s in e["sources"]:
                if s not in prev.setdefault("sources", []):
                    prev["sources"].append(s)
            if e.get("meta"):
                prev["meta"] = e["meta"]

    for e in new_candidates:
        add_event(state, "new_service", f"Новый сервис во внешнем каталоге: {e['name']} — {e['desc'] or e['domain']}")

    # 4. Изменения лимитов у провайдеров из таблиц
    provider_changes: list[dict] = []
    providers = state["providers"]
    providers_before = json.loads(json.dumps(providers))  # снимок до прогона — чтобы не ловить «изменения» на дублях
    for e in sorted(table_entries, key=lambda x: norm_name(x["name"])):
        fm = e.get("meta", {}).get("freeModels")
        if fm is None:
            continue
        key = norm_name(e["name"])
        prev = providers_before.get(key)
        if prev is None:
            providers[key] = {"name": e["name"], "freeModels": fm, "card": e.get("meta", {}).get("card", ""),
                              "context": e.get("meta", {}).get("context", ""), "updated": today()}
            if not baseline:
                provider_changes.append({"name": e["name"], "field": "freeModels", "from": None, "to": fm})
                add_event(state, "provider_new", f"В каталоге провайдеров появился {e['name']}: {fm} бесплатных моделей")
        else:
            old = prev.get("freeModels")
            if old != fm and key in providers and providers[key].get("freeModels") == old:
                provider_changes.append({"name": e["name"], "field": "freeModels", "from": old, "to": fm})
                add_event(state, "provider_change", f"{e['name']}: бесплатных моделей {old} → {fm}")
            providers[key] = {"name": e["name"], "freeModels": fm, "card": e.get("meta", {}).get("card", ""),
                              "context": e.get("meta", {}).get("context", ""), "updated": today()}

    # 5. Живой срез моделей: новые / пропавшие
    new_models: list[dict] = []
    removed_models: list[dict] = []
    live_errors: list[str] = []
    or_models, zen_models, live_errors = fetch_live_models(args.offline)

    for key, label, models in (("openrouter", "OpenRouter :free", or_models), ("opencodeZen", "OpenCode Zen", zen_models)):
        if models is None:
            continue
        cur = {m["id"]: m for m in models}
        prev_ids = state["live"].get(key)
        if prev_ids is None or baseline:
            state["live"][key] = sorted(cur.keys())
            continue
        prev_set = set(prev_ids)
        added_ids = [i for i in cur if i not in prev_set]
        removed_ids = [i for i in prev_set if i not in cur]
        for i in added_ids:
            m = cur[i]
            new_models.append({"id": i, "name": m.get("name") or i, "source": label, "context": m.get("context")})
            add_event(state, "new_models", f"{label}: новая бесплатная модель — {m.get('name') or i}")
        for i in removed_ids:
            removed_models.append({"id": i, "source": label})
            add_event(state, "removed_models", f"{label}: пропала из бесплатных — {i}")
        state["live"][key] = sorted(cur.keys())

    # 6. Статусы сайтов каталога (из data/services.json, который пишет parser/parse.py)
    status_changes: list[dict] = []
    if SERVICES_JSON.exists() and not args.offline:
        try:
            services_payload = json.loads(SERVICES_JSON.read_text(encoding="utf-8"))
            cur_status = services_payload.get("status") or {}
            prev_status = state.get("statuses") or {}
            svc_names = {s["id"]: s["name"] for s in catalog.get("services", [])}
            if prev_status and not baseline:
                for sid, code in cur_status.items():
                    old = prev_status.get(sid)
                    if old != code:
                        status_changes.append({"id": sid, "name": svc_names.get(sid, sid), "from": old, "to": code})
                        add_event(state, "status_change", f"{svc_names.get(sid, sid)}: сайт отвечал {old} → {code}")
            if cur_status:
                state["statuses"] = cur_status
        except Exception as exc:  # noqa: BLE001
            notes.append(f"статусы пропущены: {exc}")

    # 7. Итоги прогона
    ok_sources = sum(1 for s in source_stats if s["ok"])
    for s in source_stats:
        if s["ok"]:
            s["newCount"] = sum(1 for c in candidates if s["id"] in c["sources"] and c["isNew"])

    if baseline:
        add_event(state, "run", f"Базовый срез: источников {ok_sources}/{len(source_stats)}, кандидатов {len(candidates)}, "
                                f"моделей OpenRouter {len(state['live'].get('openrouter', []))} / Zen {len(state['live'].get('opencodeZen', []))}")

    state["lastRun"] = now_iso()
    save_state(state)

    history_newest = list(reversed(state["history"]))[:12]
    feed_candidates = [
        {
            "name": c["name"], "url": c["url"], "domain": c["domain"], "desc": c.get("desc", ""),
            "source": c["sources"][0], "sources": c["sources"], "isNew": bool(c["isNew"]),
            "meta": c.get("meta", {}),
        }
        for c in candidates[:MAX_CANDIDATES_IN_FEED]
    ]

    updates = {
        "generatedAt": now_iso(),
        "run": state["runs"],
        "baseline": baseline,
        "stats": {
            "sourcesOk": ok_sources,
            "sourcesTotal": len(source_stats),
            "candidatesTotal": len(candidates),
            "candidatesNew": len(new_candidates),
            "knownHits": len(known_hits),
            "seenTotal": len(state["seen"]),
            "orFree": len(state["live"].get("openrouter", [])),
            "zenFree": len(state["live"].get("opencodeZen", [])),
        },
        "sources": source_stats,
        "newModels": new_models,
        "removedModels": removed_models,
        "newCandidates": [
            {"name": c["name"], "url": c["url"], "domain": c["domain"], "desc": c.get("desc", ""),
             "source": c["sources"][0], "meta": c.get("meta", {})}
            for c in new_candidates[:40]
        ],
        "candidates": feed_candidates,
        "providerChanges": provider_changes,
        "statusChanges": status_changes,
        "history": history_newest,
        "errors": live_errors,
    }
    return updates, notes


# --------------------------------------------------------------------------- #
#  Отчёт и Issue
# --------------------------------------------------------------------------- #
def fmt_status(code) -> str:
    return str(code) if code is not None else "нет ответа"


def build_report(updates: dict) -> str:
    st = updates["stats"]
    stamp = fmt_ru(updates["generatedAt"])
    lines = [
        f"# БЕЗЛИМИТ-бот — отчёт от {stamp}",
        "",
        f"Прогон №{updates['run']}{' (базовый срез)' if updates['baseline'] else ''} · "
        f"источников: {st['sourcesOk']}/{st['sourcesTotal']} · "
        f"кандидатов во внешних каталогах: {st['candidatesTotal']} (новых: {st['candidatesNew']}) · "
        f"OpenRouter :free: {st['orFree']} · OpenCode Zen: {st['zenFree']}",
        "",
    ]

    lines.append("## Новые бесплатные модели")
    if updates["newModels"]:
        for m in updates["newModels"]:
            ctx = f" (контекст {fmt_ctx(m.get('context'))})" if m.get("context") else ""
            lines.append(f"- **{m['name']}** — {m['source']}{ctx}")
    else:
        lines.append("- новых моделей с прошлого запуска нет" if not updates["baseline"] else "- базовый срез: список моделей сохранён, сравнение — со следующего запуска")
    lines.append("")

    if updates["removedModels"]:
        lines.append("## Пропали из бесплатных")
        for m in updates["removedModels"]:
            lines.append(f"- {m['id']} — {m['source']}")
        lines.append("")

    lines.append("## Новые сервисы во внешних каталогах (в нашем каталоге их ещё нет)")
    if updates["newCandidates"]:
        for c in updates["newCandidates"]:
            desc = f" — {c['desc']}" if c.get("desc") else ""
            lines.append(f"- **[{c['name']}]({c['url']})**{desc} _(источник: {c['source']})_")
    else:
        lines.append("- новых кандидатов нет" if not updates["baseline"] else "- базовый срез: все кандидаты сохранены в bot/state.json")
    lines.append("")

    if updates["providerChanges"]:
        lines.append("## Изменились лимиты у провайдеров")
        for ch in updates["providerChanges"]:
            lines.append(f"- {ch['name']}: бесплатных моделей {ch['from']} → {ch['to']}")
        lines.append("")

    if updates["statusChanges"]:
        lines.append("## Изменились статусы сайтов")
        for ch in updates["statusChanges"]:
            lines.append(f"- {ch['name']}: {fmt_status(ch['from'])} → {fmt_status(ch['to'])}")
        lines.append("")

    lines.append("## Кандидаты, которых нет в нашем каталоге (топ)")
    for c in updates["candidates"]:
        badge = " 🆕" if c["isNew"] else ""
        desc = f" — {c['desc']}" if c.get("desc") else ""
        lines.append(f"- [{c['name']}]({c['url']}){badge}{desc} _( {', '.join(c['sources'])} )_")
    lines.append("")

    lines.append("## Источники")
    lines.append("")
    lines.append("| Источник | Записей | Новых | Статус |")
    lines.append("|---|---|---|---|")
    for s in updates["sources"]:
        state_txt = "ок" if s["ok"] else f"ошибка: {s.get('error') or '—'}"
        lines.append(f"| [{s['title']}]({s['url']}) | {s['entries']} | {s['newCount']} | {state_txt} |")
    lines.append("")
    if updates.get("errors"):
        lines.append("## Ошибки сети")
        for e in updates["errors"]:
            lines.append(f"- {e}")
        lines.append("")

    lines.append("---")
    lines.append("_Отчёт сгенерирован `bot/discover.py`. Кандидатов стоит проверить вручную и при желании добавить в `parser/catalog.json`._")
    lines.append("")
    return "\n".join(lines)


def fmt_ru(iso: str) -> str:
    months = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"]
    try:
        d = dt.datetime.fromisoformat(iso)
        return f"{d.day} {months[d.month - 1]} {d.year}, {d:%H:%M}"
    except Exception:  # noqa: BLE001
        return iso


def fmt_ctx(n) -> str:
    if not n:
        return ""
    if n >= 1_000_000:
        return (f"{n / 1_000_000:.1f}".rstrip("0").rstrip(".")).replace(".", ",") + "M"
    if n >= 1000:
        return f"{round(n / 1000)}K"
    return str(n)


def write_outputs(updates: dict, report: str) -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    REPORTS_DIR.mkdir(parents=True, exist_ok=True)

    UPDATES_PATH.write_text(json.dumps(updates, ensure_ascii=False, indent=2), encoding="utf-8")

    day = today()
    (REPORTS_DIR / "latest.md").write_text(report, encoding="utf-8")
    (REPORTS_DIR / f"{day}.md").write_text(report, encoding="utf-8")

    # Пересобираем data/services.json и data/services.js, чтобы интерфейс увидел ленту бота
    if SERVICES_JSON.exists():
        try:
            payload = json.loads(SERVICES_JSON.read_text(encoding="utf-8"))
            payload["updates"] = updates
            catalog_parser.write_outputs(payload, DATA_DIR)
        except Exception as exc:  # noqa: BLE001
            print(f"  ! не удалось пересобрать services.js: {exc}", file=sys.stderr)


def maybe_create_issue(updates: dict, state: dict) -> None:
    has_news = bool(updates["newModels"] or updates["newCandidates"] or updates["providerChanges"] or updates["statusChanges"])
    if not has_news or updates["baseline"]:
        print("  issue: новостей нет — Issue не создаю")
        return

    fingerprint = hashlib.sha1(
        json.dumps(
            {
                "models": [m["id"] for m in updates["newModels"]],
                "candidates": [c["domain"] for c in updates["newCandidates"]],
                "providers": updates["providerChanges"],
                "statuses": updates["statusChanges"],
            },
            sort_keys=True,
            ensure_ascii=False,
        ).encode("utf-8")
    ).hexdigest()
    if fingerprint == state.get("lastIssueFingerprint"):
        print("  issue: такой же отчёт уже отправлялся — пропускаю")
        return

    title = f"БЕЗЛИМИТ-бот: новое за {today()}"
    cmd = ["gh", "issue", "create", "--title", title, "--body-file", str(REPORTS_DIR / "latest.md")]
    repo = os.environ.get("GITHUB_REPOSITORY")
    if repo:
        cmd += ["--repo", repo]
    try:
        res = subprocess.run(cmd, cwd=str(ROOT), capture_output=True, text=True, timeout=60)
    except Exception as exc:  # noqa: BLE001
        print(f"  ! gh issue create не запустился: {exc}", file=sys.stderr)
        return
    if res.returncode == 0:
        state["lastIssueFingerprint"] = fingerprint
        save_state(state)
        print("  issue создан:", (res.stdout or "").strip().splitlines()[-1] if res.stdout.strip() else "ok")
    else:
        print("  ! gh issue create:", (res.stderr or res.stdout or "").strip()[:300], file=sys.stderr)


# --------------------------------------------------------------------------- #
#  main
# --------------------------------------------------------------------------- #
def main() -> int:
    ap = argparse.ArgumentParser(description="БЕЗЛИМИТ-бот: обход внешних каталогов и поиск нового")
    ap.add_argument("--offline", action="store_true", help="без сети: только пересобрать отчёт по state.json")
    ap.add_argument("--github-issue", action="store_true", help="создать Issue, если появилось что-то новое")
    ap.add_argument("--quiet", action="store_true", help="меньше вывода")
    args = ap.parse_args()

    # Офлайн: просто пересобираем отчёт по уже сохранённому data/updates.json, не трогая state
    if args.offline:
        if not UPDATES_PATH.exists():
            print("Офлайн-режим: data/updates.json ещё не создан — запусти бота без --offline.", file=sys.stderr)
            return 1
        updates = json.loads(UPDATES_PATH.read_text(encoding="utf-8"))
        report = build_report(updates)
        REPORTS_DIR.mkdir(parents=True, exist_ok=True)
        (REPORTS_DIR / "latest.md").write_text(report, encoding="utf-8")
        (REPORTS_DIR / f"{today()}.md").write_text(report, encoding="utf-8")
        print(f"Офлайн-режим: отчёт пересобран из data/updates.json (прогон №{updates.get('run')})")
        return 0

    cfg = json.loads(SOURCES_PATH.read_text(encoding="utf-8"))
    state = load_state()

    updates, notes = run(cfg, state, args)
    report = build_report(updates)
    write_outputs(updates, report)

    if args.github_issue:
        maybe_create_issue(updates, state)

    if not args.quiet:
        st = updates["stats"]
        print("БЕЗЛИМИТ-бот: прогон №%d%s" % (updates["run"], " (базовый срез)" if updates["baseline"] else ""))
        print(f"  источников ок:       {st['sourcesOk']}/{st['sourcesTotal']}")
        print(f"  кандидатов:          {st['candidatesTotal']} (новых: {st['candidatesNew']})")
        print(f"  новых моделей:       {len(updates['newModels'])}  (OpenRouter {st['orFree']}, Zen {st['zenFree']})")
        if updates["providerChanges"]:
            print(f"  изменений лимитов:   {len(updates['providerChanges'])}")
        if updates["statusChanges"]:
            print(f"  изменений статусов:  {len(updates['statusChanges'])}")
        for n in notes:
            print("  ·", n)
        for e in updates.get("errors") or []:
            print("  ! сеть:", e)
        print(f"  -> {UPDATES_PATH}")
        print(f"  -> {REPORTS_DIR / 'latest.md'}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
