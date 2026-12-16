/* ==========================================================================
   БЕЗЛИМИТ — логика интерфейса
   Ванильный JS, без зависимостей и сборки.
   Данные приходят из data/services.js (window.BEZLIMIT_DATA),
   который генерирует parser/parse.py.
   ========================================================================== */

(function () {
  "use strict";

  /* ---------- Ссылки на DOM ---------- */

  const $ = (id) => document.getElementById(id);

  const els = {
    tickerTrack: $("tickerTrack"),
    eyebrowText: $("eyebrowText"),
    stats: $("stats"),
    featuredGrid: $("featuredGrid"),
    resultInfo: $("resultInfo"),
    categoryList: $("categoryList"),
    fNoCard: $("fNoCard"),
    fNoSignup: $("fNoSignup"),
    fGenerous: $("fGenerous"),
    sort: $("sort"),
    resetFilters: $("resetFilters"),
    cards: $("cards"),
    empty: $("empty"),
    emptyText: $("emptyText"),
    emptyReset: $("emptyReset"),
    orCount: $("orCount"),
    orList: $("orList"),
    orMeta: $("orMeta"),
    zenCount: $("zenCount"),
    zenList: $("zenList"),
    zenMeta: $("zenMeta"),
    liveNote: $("liveNote"),
    copyCmd: $("copyCmd"),
    favToggle: $("favToggle"),
    favCount: $("favCount"),
    themeToggle: $("themeToggle"),
    randomBtn: $("randomBtn"),
    detail: $("detail"),
    detailPanel: $("detailPanel"),
    year: $("year"),
    footerStamp: $("footerStamp"),
    search: $("search"),
    searchClear: $("searchClear"),
    botNote: $("botNote"),
    botStats: $("botStats"),
    botNews: $("botNews"),
    botCandidates: $("botCandidates"),
    botSources: $("botSources"),
    botCopy: $("botCopy"),
  };

  /* ---------- Константы и состояние ---------- */

  const ACCESS = { web: "Веб", app: "Приложение", cli: "CLI", ide: "IDE", api: "API", local: "Локально" };
  const MONTHS = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
  const SORT_LABEL = { generosity: "по щедрости", name: "по названию", category: "по категории" };
  const LS_FAVS = "bezlimit:favs";
  const LS_THEME = "bezlimit:theme";
  const CMD = "python parser/parse.py";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let DATA = null;
  let SERVICES = [];
  let CATS = [];
  let CAT_MAP = {};
  let CAT_ORDER = {};
  let BY_ID = {};

  const state = {
    q: "",
    cat: "all",
    noCard: false,
    noSignup: false,
    generous: false,
    favOnly: false,
    sort: "generosity",
    favs: loadFavs(),
  };

  /* ---------- Утилиты ---------- */

  const esc = (value) =>
    String(value == null ? "" : value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

  const norm = (value) => String(value || "").toLowerCase().replace(/ё/g, "е");

  const pad2 = (n) => String(n).padStart(2, "0");

  const icon = (name, cls) => `<svg class="icon${cls ? " " + cls : ""}" aria-hidden="true"><use href="#i-${name}"/></svg>`;

  function loadFavs() {
    try {
      const raw = JSON.parse(localStorage.getItem(LS_FAVS) || "[]");
      return new Set(Array.isArray(raw) ? raw : []);
    } catch (e) {
      return new Set();
    }
  }

  function saveFavs() {
    try {
      localStorage.setItem(LS_FAVS, JSON.stringify(Array.from(state.favs)));
    } catch (e) {
      /* приватный режим — просто живём без сохранения */
    }
  }

  function fmtDate(iso) {
    const d = iso ? new Date(iso) : new Date();
    if (isNaN(d.getTime())) return String(iso || "");
    return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
  }

  function fmtTime(iso) {
    const d = iso ? new Date(iso) : null;
    if (!d || isNaN(d.getTime())) return "";
    return d.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
  }

  function fmtCtx(n) {
    if (!n) return "";
    if (n >= 1000000) return (Math.round((n / 1000000) * 10) / 10).toString().replace(".", ",") + "M";
    if (n >= 1000) return Math.round(n / 1000) + "K";
    return String(n);
  }

  function bars(g) {
    let out = "";
    for (let i = 1; i <= 5; i++) out += `<i class="${i <= g ? "on" : ""}"></i>`;
    return out;
  }

  function statusInfo(code) {
    if (code == null) return { cls: "off", text: "не проверялся" };
    if (code < 400) return { cls: "ok", text: "сайт отвечает · " + code };
    if (code === 403 || code === 429) return { cls: "warn", text: "онлайн, защита от ботов · " + code };
    if (code < 500) return { cls: "warn", text: "отвечает с ошибкой · " + code };
    return { cls: "off", text: "не отвечает · " + code };
  }

  function liveModels(key) {
    const src = (DATA && DATA.live && DATA.live[key]) || null;
    if (!src || !src.ok || !Array.isArray(src.models)) return [];
    return src.models;
  }

  /* ---------- Производные данные ---------- */

  function derive() {
    const catalog = (DATA && DATA.catalog) || {};
    CATS = Array.isArray(catalog.categories) ? catalog.categories : [];
    SERVICES = Array.isArray(catalog.services) ? catalog.services : [];
    CAT_MAP = {};
    CAT_ORDER = {};
    BY_ID = {};
    CATS.forEach((c, i) => {
      CAT_MAP[c.id] = c;
      CAT_ORDER[c.id] = i;
    });
    SERVICES.forEach((s, i) => {
      s._idx = i;
      BY_ID[s.id] = s;
    });
  }

  /* ---------- Рендер: бегущая строка, герой, подвал ---------- */

  function renderTicker() {
    const orModels = liveModels("openrouter");
    const zenModels = liveModels("opencodeZen");
    const stats = (DATA && DATA.stats) || {};
    const items = [
      "обновлено " + fmtDate(DATA.generatedAt),
      SERVICES.length + " сервисов в каталоге",
      (stats.noCard || SERVICES.length) + " из " + SERVICES.length + " — без карты",
      "OpenRouter: " + orModels.length + " бесплатных моделей",
      "OpenCode Zen: " + zenModels.length + " бесплатных моделей",
    ];
    orModels.slice(0, 3).forEach((m) => items.push(m.name + " :free"));
    zenModels.slice(0, 3).forEach((m) => items.push(m.name));
    items.push(
      "DeepSeek бесплатно в WorkBuddy AI",
      "GitHub Copilot Free: 2 000 автодополнений в месяц",
      "Mistral: 1 млрд токенов в месяц",
      "Antigravity CLI: бесплатно с аккаунтом Google",
      "DeepSeek: дневная квота диалогов",
      "Ollama: без лимитов на своём железе"
    );
    const up = DATA.updates;
    if (up && up.stats) {
      items.push(
        `бот: ${up.stats.sourcesOk}/${up.stats.sourcesTotal} внешних каталогов, ${up.stats.candidatesTotal} кандидатов`
      );
    }
    const doubled = items.concat(items);
    const half = doubled.map((t) => `<span class="ticker__item">${esc(t)}</span>`).join("");
    els.tickerTrack.innerHTML = half + half;
  }

  function renderHero() {
    const stats = (DATA && DATA.stats) || {};
    els.eyebrowText.textContent = `Каталог · обновлён ${fmtDate(DATA.generatedAt)} · данные парсера живые`;

    const orCount = liveModels("openrouter").length;
    const zenCount = liveModels("opencodeZen").length;

    const cards = [
      { num: SERVICES.length, label: "сервисов в каталоге" },
      { num: orCount, label: "бесплатных моделей в OpenRouter прямо сейчас" },
      { num: zenCount, label: "бесплатных моделей в OpenCode Zen" },
      { num: (stats.noCard || SERVICES.length) + "/" + SERVICES.length, label: "без привязки карты", small: true },
    ];

    els.stats.innerHTML = cards
      .map(
        (c) => `
        <div class="stat">
          <span class="stat__num${c.small ? " stat__num--sm" : ""}" data-count="${esc(c.num)}">${esc(c.num)}</span>
          <span class="stat__label">${esc(c.label)}</span>
        </div>`
      )
      .join("");

    if (!reduceMotion) {
      els.stats.querySelectorAll("[data-count]").forEach((el) => {
        const raw = el.dataset.count;
        const target = Number(raw);
        if (!Number.isFinite(target) || raw.indexOf("/") !== -1) return;
        const start = performance.now();
        const dur = 1100;
        const step = (now) => {
          const p = Math.min(1, (now - start) / dur);
          const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
          el.textContent = String(Math.round(target * eased));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }
  }

  function renderFooter() {
    els.year.textContent = String(new Date().getFullYear());
    els.footerStamp.textContent = "данные: " + fmtDate(DATA.generatedAt) + " · " + SERVICES.length + " сервисов";
  }

  /* ---------- Рендер: выбор редакции ---------- */

  function renderFeatured() {
    const list = SERVICES.filter((s) => s.featured);
    els.featuredGrid.innerHTML = list
      .map((s, i) => {
        const tags = (s.tags || []).slice(0, i === 0 ? 3 : 2).map((t) => esc(t)).join(" / ");
        return `
        <article class="fcard reveal" style="--i:${i}" data-id="${esc(s.id)}">
          <div class="fcard__top">
            <span class="fcard__no">${pad2(i + 1)}</span>
            <span class="fcard__kicker">${esc(s.kicker)}</span>
          </div>
          <h3 class="fcard__name"><button class="card__open" type="button" data-open="${esc(s.id)}">${esc(s.name)}</button></h3>
          <p class="fcard__limit">${esc(s.limitShort)}</p>
          <p class="fcard__tag">${esc(s.tagline)}</p>
          <div class="fcard__foot">
            <span class="fcard__tags">${tags}</span>
            <span class="fcard__more" aria-hidden="true">Подробнее ${icon("arrow")}</span>
          </div>
        </article>`;
      })
      .join("");
    observeReveal(els.featuredGrid);
  }

  /* ---------- Рендер: категории ---------- */

  function renderCategories() {
    const counts = {};
    SERVICES.forEach((s) => {
      counts[s.category] = (counts[s.category] || 0) + 1;
    });
    const items = [{ id: "all", title: "Все", count: SERVICES.length }].concat(
      CATS.map((c) => ({ id: c.id, title: c.title, count: counts[c.id] || 0 }))
    );
    els.categoryList.innerHTML = items
      .map(
        (c) => `
        <button class="cat" type="button" data-cat="${esc(c.id)}" aria-pressed="${state.cat === c.id}">
          <span>${esc(c.title)}</span>
          <span class="cat__count">${c.count}</span>
        </button>`
      )
      .join("");
  }

  function syncCategoryButtons() {
    els.categoryList.querySelectorAll(".cat").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.cat === state.cat));
    });
  }

  /* ---------- Рендер: каталог ---------- */

  function filteredServices() {
    const words = norm(state.q).trim().split(/\s+/).filter(Boolean);

    const list = SERVICES.filter((s) => {
      if (state.cat !== "all" && s.category !== state.cat) return false;
      if (state.noCard && !s.noCard) return false;
      if (state.noSignup && !s.noSignup) return false;
      if (state.generous && s.generosity < 4) return false;
      if (state.favOnly && !state.favs.has(s.id)) return false;
      if (!words.length) return true;

      const hay = norm(
        [s.name, s.kicker, s.tagline, s.description, s.limitShort]
          .concat(s.limits || [], s.models || [], s.tags || [], [(CAT_MAP[s.category] || {}).title || ""])
          .join(" ")
      );
      return words.every((w) => hay.indexOf(w) !== -1);
    });

    const byName = (a, b) => a.name.localeCompare(b.name, "ru");
    if (state.sort === "name") {
      list.sort(byName);
    } else if (state.sort === "category") {
      list.sort((a, b) => (CAT_ORDER[a.category] || 0) - (CAT_ORDER[b.category] || 0) || b.generosity - a.generosity || byName(a, b));
    } else {
      list.sort((a, b) => b.generosity - a.generosity || byName(a, b));
    }
    return list;
  }

  function cardHTML(s, i) {
    const fav = state.favs.has(s.id);
    const models = s.models || [];
    const shown = models.slice(0, 3);
    const rest = models.length - shown.length;
    const chips =
      shown.map((m) => `<span class="chip">${esc(m)}</span>`).join("") +
      (rest > 0 ? `<span class="chip chip--more" title="${esc(models.slice(3).join(", "))}">+${rest}</span>` : "");
    const access = (s.access || []).map((a) => ACCESS[a] || a).join(" · ");
    const catTitle = (CAT_MAP[s.category] || {}).title || "";

    return `
      <article class="card reveal" style="--i:${i % 8}" data-id="${esc(s.id)}" data-cat="${esc(s.category)}" aria-label="${esc(s.name)} — ${esc(catTitle)}">
        <div class="card__top">
          <span class="card__no">${pad2(s._idx + 1)}</span>
          <span class="card__kicker">${esc(s.kicker)}</span>
          <button class="card__fav" type="button" data-fav="${esc(s.id)}" aria-pressed="${fav}" aria-label="${fav ? "Убрать из избранного" : "В избранное"}: ${esc(s.name)}" title="${fav ? "Убрать из избранного" : "В избранное"}">${icon("star")}</button>
        </div>
        <h3 class="card__name"><button class="card__open" type="button" data-open="${esc(s.id)}">${esc(s.name)}</button></h3>
        <p class="card__limit">${esc(s.limitShort)}</p>
        <p class="card__tagline">${esc(s.tagline)}</p>
        <div class="card__models">${chips}</div>
        <div class="card__foot">
          <span class="card__access">${esc(access)}</span>
          <span class="bars" role="img" aria-label="Щедрость: ${s.generosity} из 5" title="Щедрость: ${s.generosity} из 5">
            <span class="bars__label">щедрость</span>${bars(s.generosity)}
          </span>
        </div>
      </article>`;
  }

  function renderCatalog() {
    const list = filteredServices();

    if (list.length) {
      els.empty.hidden = true;
      els.cards.hidden = false;
      els.cards.innerHTML = list.map(cardHTML).join("");
      observeReveal(els.cards);
    } else {
      els.cards.innerHTML = "";
      els.cards.hidden = true;
      els.empty.hidden = false;
      if (state.favOnly && state.favs.size === 0) {
        els.emptyText.textContent = "В избранном пока пусто. Жми на звёздочку в карточке сервиса — и он появится здесь.";
      } else if (state.favOnly) {
        els.emptyText.textContent = "Среди избранных ничего не нашлось под текущие фильтры. Попробуй сбросить условия.";
      } else if (state.q.trim()) {
        els.emptyText.textContent = "По запросу «" + state.q.trim() + "» ничего нет. Попробуй другое слово или сбрось фильтры.";
      } else {
        els.emptyText.textContent = "Под такие условия пока никто не подошёл. Попробуй сбросить фильтры — в каталоге точно есть что-то бесплатное.";
      }
    }

    let info = "Показано " + list.length + " из " + SERVICES.length + " · " + SORT_LABEL[state.sort];
    if (state.q.trim()) info += " · поиск: «" + state.q.trim() + "»";
    if (state.cat !== "all") info += " · " + ((CAT_MAP[state.cat] || {}).title || "");
    els.resultInfo.textContent = info;
  }

  /* ---------- Рендер: живые данные ---------- */

  function renderLive() {
    const or = (DATA.live && DATA.live.openrouter) || {};
    const zen = (DATA.live && DATA.live.opencodeZen) || {};
    const orModels = liveModels("openrouter");
    const zenModels = liveModels("opencodeZen");

    els.orCount.textContent = or.ok ? String(orModels.length) : "—";
    els.zenCount.textContent = zen.ok ? String(zenModels.length) : "—";

    const listHTML = (models, emptyNote) => {
      if (!models.length) {
        return `<li class="live__empty">${esc(emptyNote)}</li>`;
      }
      const LIMIT = 14;
      const rows = models
        .slice(0, LIMIT)
        .map((m) => {
          const title = m.id ? m.id : m.name;
          const ctx = fmtCtx(m.context);
          return `<li title="${esc(title)}"><span class="live__name">${esc(m.name)}</span><span class="live__ctx">${esc(ctx)}</span></li>`;
        })
        .join("");
      const tail = models.length > LIMIT ? `<li class="live__empty">…и ещё ${models.length - LIMIT} — полный список в API</li>` : "";
      return rows + tail;
    };

    els.orList.innerHTML = listHTML(orModels, "Нет соединения с OpenRouter. Запусти python parser/parse.py, чтобы обновить данные.");
    els.zenList.innerHTML = listHTML(zenModels, "Нет соединения с OpenCode Zen. Запусти python parser/parse.py, чтобы обновить данные.");

    els.orMeta.textContent = or.ok
      ? `обновлено ${fmtTime(or.fetchedAt)} · openrouter.ai/api/v1/models`
      : "источник недоступен";
    els.zenMeta.textContent = zen.ok
      ? `обновлено ${fmtTime(zen.fetchedAt)} · opencode.ai/zen/v1/models`
      : "источник недоступен";

    els.liveNote.textContent =
      "Парсер сам сходил в открытые API и вытащил то, что бесплатно прямо сейчас. Срез от " +
      fmtDate(DATA.generatedAt) +
      ", " +
      (fmtTime(DATA.generatedAt) || "—") +
      ": списки моделей меняются каждую неделю.";
  }

  /* ---------- Рендер: что нашёл бот ---------- */

  function fmtFeedTime(iso) {
    const d = iso ? new Date(iso) : null;
    if (!d || isNaN(d.getTime())) return "";
    return `${pad2(d.getDate())}.${pad2(d.getMonth() + 1)} · ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
  }

  function renderBot() {
    if (!els.botStats) return;
    const up = DATA.updates;

    if (!up || !up.stats) {
      els.botStats.innerHTML = "";
      els.botNote.textContent = "Бот ещё не запускался — запусти python bot/discover.py, и здесь появится лента находок.";
      els.botNews.innerHTML = `<li class="feed__empty">Пока пусто. Бот ещё не обходил внешние каталоги.</li>`;
      els.botCandidates.innerHTML = `<li class="cands__empty">Пока пусто.</li>`;
      els.botSources.innerHTML = "";
      return;
    }

    const st = up.stats || {};
    const newsCount =
      (up.newModels || []).length +
      (up.newCandidates || []).length +
      (up.providerChanges || []).length +
      (up.statusChanges || []).length;

    const stats = [
      { num: "№" + up.run, label: up.baseline ? "прогон · базовый срез" : "прогон бота" },
      { num: `${st.sourcesOk}/${st.sourcesTotal}`, label: "внешних каталогов обойдено" },
      { num: String(st.candidatesTotal), label: "кандидатов нашли в каталогах" },
      { num: newsCount ? "+" + newsCount : "0", label: "новостей с прошлого запуска", hot: newsCount > 0 },
    ];
    els.botStats.innerHTML = stats
      .map(
        (x) => `
        <div class="bot__stat${x.hot ? " bot__stat--hot" : ""}">
          <span class="bot__stat-num">${esc(x.num)}</span>
          <span class="bot__stat-label">${esc(x.label)}</span>
        </div>`
      )
      .join("");

    els.botNote.textContent =
      "Бот обходит чужие каталоги бесплатных ИИ и сверяет их с нашей подборкой. Последний запуск: " +
      fmtDate(up.generatedAt) +
      ", " +
      (fmtTime(up.generatedAt) || "—") +
      ".";

    const TYPE_LABEL = {
      new_models: "модель",
      removed_models: "минус",
      new_service: "сервис",
      provider_change: "лимиты",
      provider_new: "лимиты",
      status_change: "сайт",
      source: "каталог",
      run: "прогон",
    };
    const feed = (up.history || []).slice(0, 9);
    els.botNews.innerHTML = feed.length
      ? feed
          .map(
            (h) =>
              `<li><span class="feed__time">${esc(fmtFeedTime(h.at))}</span><span><span class="feed__type">${esc(
                TYPE_LABEL[h.type] || h.type || "бот"
              )}</span>${esc(h.text)}</span></li>`
          )
          .join("")
      : `<li class="feed__empty">Пока тихо: с прошлого запуска новых моделей и сервисов не появилось.</li>`;

    const cands = up.candidates || [];
    els.botCandidates.innerHTML = cands.length
      ? cands
          .slice(0, 10)
          .map(
            (c, i) => `
        <li>
          <a class="cand" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">
            <span class="cand__no">${pad2(i + 1)}</span>
            <span class="cand__body">
              <span class="cand__name">${esc(c.name)}${c.isNew ? '<span class="cand__new">новый</span>' : ""}<span class="cand__src"> · ${esc(
              c.domain || ""
            )}</span></span>
              <span class="cand__desc">${esc(c.desc || "")}</span>
            </span>
            ${icon("arrow", "cand__arrow")}
          </a>
        </li>`
          )
          .join("")
      : `<li class="cands__empty">Кандидатов пока нет.</li>`;

    const srcs = up.sources || [];
    els.botSources.innerHTML = srcs
      .map(
        (s) =>
          `<a class="bsrc${s.ok ? "" : " bsrc--fail"}" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" title="${esc(
            s.error ? "ошибка: " + s.error : s.title
          )}"><b>${esc(s.title)}</b> · ${s.entries} записей · ${s.ok ? "ок" : "ошибка"}</a>`
      )
      .join("");
  }

  /* ---------- Появление блоков ---------- */

  let revealObserver = null;

  function observeReveal(container) {
    const nodes = container.querySelectorAll(".reveal:not(.in)");
    if (!nodes.length) return;

    if (reduceMotion || typeof IntersectionObserver === "undefined") {
      nodes.forEach((n) => n.classList.add("in"));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.06, rootMargin: "0px 0px -36px 0px" }
      );
    }
    nodes.forEach((n) => revealObserver.observe(n));
  }

  /* ---------- Карточка сервиса ---------- */

  function openDetail(id) {
    const s = BY_ID[id];
    if (!s) return;

    const st = statusInfo((DATA.status || {})[id]);
    const fav = state.favs.has(id);
    const idx = pad2(s._idx + 1);
    const total = pad2(SERVICES.length);

    els.detailPanel.innerHTML = `
      <button class="icon-btn detail__close" type="button" data-close aria-label="Закрыть карточку">${icon("close")}</button>

      <header class="detail__head">
        <p class="detail__kicker">
          <span class="accent">${idx} / ${total}</span>
          <span>${esc(s.kicker)}</span>
          <span class="status status--${st.cls}">${esc(st.text)}</span>
        </p>
        <h2 class="detail__name" id="detailName">${esc(s.name)}</h2>
        <p class="detail__tagline">${esc(s.tagline)}</p>
      </header>

      <div class="detail__grid">
        <div class="detail__main">
          <div class="dblock">
            <h3>Что это</h3>
            <p>${esc(s.description)}</p>
          </div>
          <div class="dblock">
            <h3>Лимиты и что дают</h3>
            <ul class="dlimits">${(s.limits || []).map((l) => `<li>${esc(l)}</li>`).join("")}</ul>
          </div>
          <div class="dblock">
            <h3>Как начать</h3>
            <ol class="dsteps">${(s.steps || []).map((x) => `<li><span>${esc(x)}</span></li>`).join("")}</ol>
          </div>
          <div class="dcaveat">
            ${icon("alert")}
            <div>
              <h4>Подвох</h4>
              <p>${esc(s.caveat)}</p>
            </div>
          </div>
          ${
            s.sources && s.sources.length
              ? `<div class="dblock">
                  <h3>Источники и проверка</h3>
                  <ul class="dsources">${s.sources
                    .map(
                      (x) =>
                        `<li><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.title)} ${icon("external")}</a></li>`
                    )
                    .join("")}</ul>
                </div>`
              : ""
          }
        </div>

        <aside class="detail__side">
          <div class="dcard">
            <span class="dcard__label">Главный лимит</span>
            <span class="dcard__limit">${esc(s.limitShort)}</span>
            <div class="drow"><span class="drow__key">Щедрость</span><span class="drow__val"><span class="bars">${bars(s.generosity)}</span></span></div>
            <div class="drow"><span class="drow__key">Карта</span><span class="drow__val">${s.noCard ? "не нужна" : "нужна"}</span></div>
            <div class="drow"><span class="drow__key">Регистрация</span><span class="drow__val">${s.noSignup ? "не нужна" : "нужна"}</span></div>
            <div class="drow"><span class="drow__key">Доступ</span><span class="drow__val">${esc((s.access || []).map((a) => ACCESS[a] || a).join(" · "))}</span></div>
            <div class="drow"><span class="drow__key">Проверено</span><span class="drow__val">${esc(fmtDate(s.checked))}</span></div>
          </div>
          <div class="dblock">
            <h3>Модели</h3>
            <div class="dtags">${(s.models || []).map((m) => `<span class="chip">${esc(m)}</span>`).join("")}</div>
          </div>
          <div class="dblock">
            <h3>Теги</h3>
            <div class="dtags">${(s.tags || []).map((t) => `<span class="chip">#${esc(t)}</span>`).join("")}</div>
          </div>
        </aside>
      </div>

      <div class="detail__actions">
        <a class="btn btn--solid" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">Открыть сайт ${icon("external")}</a>
        <button class="btn btn--ghost fav-btn" type="button" data-fav="${esc(s.id)}" aria-pressed="${fav}">${icon("star")}<span>${fav ? "В избранном" : "В избранное"}</span></button>
        <button class="btn btn--ghost" type="button" data-random>${icon("shuffle")}Случайный сервис</button>
      </div>`;

    if (typeof els.detail.showModal === "function") {
      if (!els.detail.open) els.detail.showModal();
    } else {
      els.detail.setAttribute("open", "");
    }
    els.detailPanel.scrollTop = 0;
    document.body.style.overflow = "hidden";
  }

  function closeDetail() {
    if (typeof els.detail.close === "function" && els.detail.open) els.detail.close();
    else els.detail.removeAttribute("open");
    document.body.style.overflow = "";
  }

  /* ---------- Избранное ---------- */

  function syncFavUI() {
    const count = state.favs.size;
    els.favCount.textContent = String(count);
    els.favToggle.setAttribute("aria-pressed", String(state.favOnly));

    document.querySelectorAll("[data-fav]").forEach((btn) => {
      const id = btn.dataset.fav;
      const on = state.favs.has(id);
      btn.setAttribute("aria-pressed", String(on));
      if (btn.classList.contains("fav-btn")) {
        const label = btn.querySelector("span");
        if (label) label.textContent = on ? "В избранном" : "В избранное";
      } else {
        btn.setAttribute("aria-label", (on ? "Убрать из избранного" : "В избранное") + ": " + ((BY_ID[id] || {}).name || ""));
        btn.title = on ? "Убрать из избранного" : "В избранное";
      }
    });
  }

  function toggleFav(id) {
    if (!BY_ID[id]) return;
    if (state.favs.has(id)) state.favs.delete(id);
    else state.favs.add(id);
    saveFavs();
    syncFavUI();
    if (state.favOnly) renderCatalog();
  }

  /* ---------- Сброс фильтров ---------- */

  function resetAll() {
    state.q = "";
    state.cat = "all";
    state.noCard = false;
    state.noSignup = false;
    state.generous = false;
    state.favOnly = false;
    state.sort = "generosity";

    els.search.value = "";
    els.searchClear.hidden = true;
    els.fNoCard.checked = false;
    els.fNoSignup.checked = false;
    els.fGenerous.checked = false;
    els.sort.value = "generosity";
    syncCategoryButtons();
    syncFavUI();
    renderCatalog();
  }

  /* ---------- Тема ---------- */

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "ink" ? "#15120e" : "#f3eddf");
    els.themeToggle.setAttribute("aria-label", theme === "ink" ? "Включить светлую тему" : "Включить тёмную тему");
    els.themeToggle.title = theme === "ink" ? "Светлая тема" : "Тёмная тема";
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(LS_THEME);
    } catch (e) {
      saved = null;
    }
    let urlTheme = null;
    try {
      const m = /[?&]theme=(ink|paper)/.exec(location.search);
      urlTheme = m ? m[1] : null;
    } catch (e) {
      urlTheme = null;
    }
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(urlTheme || (saved === "ink" || saved === "paper" ? saved : prefersDark ? "ink" : "paper"));
  }

  /* ---------- Копирование команды ---------- */

  async function copyToClipboard(btn, text) {
    if (!btn) return;
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch (e) {
      ok = false;
    }
    if (!ok) {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.top = "-1000px";
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch (e) {
        ok = false;
      }
    }

    const label = btn.querySelector("span");
    const use = btn.querySelector("use");
    btn.dataset.copied = ok ? "true" : "false";
    if (label) label.textContent = ok ? "Скопировано" : "Не вышло";
    if (use) use.setAttribute("href", ok ? "#i-check" : "#i-close");
    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(() => {
      btn.dataset.copied = "false";
      if (label) label.textContent = "Копировать";
      if (use) use.setAttribute("href", "#i-copy");
    }, 2000);
  }

  /* ---------- Полный рендер ---------- */

  function renderAll() {
    renderTicker();
    renderHero();
    renderFeatured();
    renderCategories();
    renderCatalog();
    renderLive();
    renderBot();
    renderFooter();
    syncFavUI();
  }

  function renderNoData() {
    const msg = `
      <p class="empty__mark">*</p>
      <h3 class="empty__title">Данные каталога не найдены</h3>
      <p class="empty__text">Файл <code>data/services.js</code> ещё не сгенерирован. Открой терминал в папке проекта и запусти <code>python parser/parse.py</code> — парсер соберёт данные, после этого обнови страницу.</p>`;
    els.featuredGrid.innerHTML = `<div class="empty" style="grid-column:1/-1">${msg}</div>`;
    els.cards.innerHTML = "";
    els.cards.hidden = true;
    els.empty.hidden = true;
    els.resultInfo.textContent = "Данные не собраны";
    els.stats.innerHTML = "";
    els.orList.innerHTML = `<li class="live__empty">Нет данных. Запусти python parser/parse.py.</li>`;
    els.zenList.innerHTML = `<li class="live__empty">Нет данных. Запусти python parser/parse.py.</li>`;
    els.orCount.textContent = "—";
    els.zenCount.textContent = "—";
  }

  /* ---------- События ---------- */

  let searchTimer = null;

  function bindEvents() {
    // поиск
    els.search.addEventListener("input", () => {
      els.searchClear.hidden = !els.search.value;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        state.q = els.search.value;
        renderCatalog();
      }, 70);
    });

    els.searchClear.addEventListener("click", () => {
      els.search.value = "";
      els.searchClear.hidden = true;
      state.q = "";
      renderCatalog();
      els.search.focus();
    });

    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      const typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (e.target && e.target.isContentEditable);

      if (e.key === "/" && !typing && !els.detail.open) {
        e.preventDefault();
        els.search.focus();
        els.search.select();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        els.search.focus();
        els.search.select();
        return;
      }
      if (e.key === "Escape" && document.activeElement === els.search) {
        if (els.search.value) {
          els.search.value = "";
          els.searchClear.hidden = true;
          state.q = "";
          renderCatalog();
        } else {
          els.search.blur();
        }
      }
    });

    // категории
    els.categoryList.addEventListener("click", (e) => {
      const btn = e.target.closest(".cat");
      if (!btn) return;
      state.cat = btn.dataset.cat;
      syncCategoryButtons();
      renderCatalog();
    });

    // переключатели
    els.fNoCard.addEventListener("change", () => {
      state.noCard = els.fNoCard.checked;
      renderCatalog();
    });
    els.fNoSignup.addEventListener("change", () => {
      state.noSignup = els.fNoSignup.checked;
      renderCatalog();
    });
    els.fGenerous.addEventListener("change", () => {
      state.generous = els.fGenerous.checked;
      renderCatalog();
    });

    // сортировка
    els.sort.addEventListener("change", () => {
      state.sort = els.sort.value;
      renderCatalog();
    });

    // сброс
    els.resetFilters.addEventListener("click", resetAll);
    els.emptyReset.addEventListener("click", resetAll);

    // избранное в шапке
    els.favToggle.addEventListener("click", () => {
      state.favOnly = !state.favOnly;
      syncFavUI();
      renderCatalog();
      if (state.favOnly && window.innerWidth < 980) {
        document.getElementById("catalog").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      }
    });

    // тема
    els.themeToggle.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "ink" ? "paper" : "ink";
      applyTheme(next);
      try {
        localStorage.setItem(LS_THEME, next);
      } catch (e) {
        /* ignore */
      }
    });

    // случайный сервис
    els.randomBtn.addEventListener("click", () => {
      if (!SERVICES.length) return;
      openDetail(SERVICES[Math.floor(Math.random() * SERVICES.length)].id);
    });

    // делегирование кликов: открыть карточку / звёздочка / закрыть / случайный
    document.addEventListener("click", (e) => {
      const favBtn = e.target.closest("[data-fav]");
      if (favBtn) {
        e.preventDefault();
        e.stopPropagation();
        toggleFav(favBtn.dataset.fav);
        return;
      }

      const openBtn = e.target.closest("[data-open]");
      if (openBtn) {
        e.preventDefault();
        openDetail(openBtn.dataset.open);
        return;
      }

      if (e.target.closest("[data-close]")) {
        closeDetail();
        return;
      }

      if (e.target.closest("[data-random]")) {
        if (SERVICES.length > 1) {
          let next = SERVICES[Math.floor(Math.random() * SERVICES.length)];
          const current = els.detailPanel.querySelector(".fav-btn");
          if (current && SERVICES.length > 1) {
            let guard = 0;
            while (next.id === current.dataset.fav && guard++ < 8) {
              next = SERVICES[Math.floor(Math.random() * SERVICES.length)];
            }
          }
          openDetail(next.id);
        }
        return;
      }
    });

    // клик по подложке диалога
    els.detail.addEventListener("click", (e) => {
      if (e.target === els.detail) closeDetail();
    });

    // диалог закрыт любым способом (Esc, кнопка, close())
    els.detail.addEventListener("close", () => {
      document.body.style.overflow = "";
    });

    // копирование команд
    els.copyCmd.addEventListener("click", () => copyToClipboard(els.copyCmd, CMD));
    if (els.botCopy) els.botCopy.addEventListener("click", () => copyToClipboard(els.botCopy, "python bot/discover.py"));
  }

  /* ---------- Обновление данных, если открыто через http ---------- */

  async function refreshIfServed() {
    if (!/^https?:$/.test(location.protocol)) return;
    try {
      const res = await fetch("data/services.json", { cache: "no-store" });
      if (!res.ok) return;
      const fresh = await res.json();
      if (!fresh || !fresh.catalog || !Array.isArray(fresh.catalog.services)) return;
      if (fresh.generatedAt === DATA.generatedAt) return;
      DATA = fresh;
      derive();
      renderAll();
    } catch (e) {
      /* офлайн или file:// — работаем на встроенных данных */
    }
  }

  /* ---------- Старт ---------- */

  function start() {
    initTheme();
    bindEvents();

    const embedded = window.BEZLIMIT_DATA;
    if (!embedded || !embedded.catalog || !Array.isArray(embedded.catalog.services) || !embedded.catalog.services.length) {
      renderNoData();
      return;
    }

    DATA = embedded;
    derive();
    renderAll();
    refreshIfServed();

    // диплинк: ?open=opencode сразу откроет карточку сервиса
    try {
      const m = /[?&]open=([a-z0-9-]+)/i.exec(location.search);
      if (m && BY_ID[m[1]]) openDetail(m[1]);
    } catch (e) {
      /* ignore */
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
