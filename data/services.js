/* Сгенерировано parser/parse.py — не редактируй вручную. */
window.BEZLIMIT_DATA = {
  "generatedAt": "2026-12-31T13:49:22+00:00",
  "generator": "bezlimit/parser/parse.py",
  "catalog": {
    "meta": {
      "title": "БЕЗЛИМИТ",
      "subtitle": "Каталог сервисов, где ИИ дают бесплатно или с щедрыми лимитами",
      "version": "1.0",
      "checked": "2026-12-16"
    },
    "categories": [
      {
        "id": "cli",
        "title": "Терминал и CLI",
        "hint": "Агенты, которые живут в консоли"
      },
      {
        "id": "ide",
        "title": "IDE и редакторы",
        "hint": "Редакторы с ИИ внутри"
      },
      {
        "id": "api",
        "title": "API и модели",
        "hint": "Ключи и эндпоинты для своего кода"
      },
      {
        "id": "chat",
        "title": "Чаты и ассистенты",
        "hint": "Веб и приложения, где можно просто спрашивать"
      },
      {
        "id": "cloud",
        "title": "GPU и облако",
        "hint": "Бесплатные мощности для своих моделей"
      },
      {
        "id": "local",
        "title": "Локально, без лимитов",
        "hint": "Работает на твоём железе"
      }
    ],
    "services": [
      {
        "id": "workbuddy",
        "name": "WorkBuddy AI",
        "category": "chat",
        "kicker": "AI-ассистент · агент",
        "tagline": "DeepSeek и другие модели — бесплатно, прямо в этом приложении",
        "description": "AI-ассистент, который даёт доступ к DeepSeek и другим сильным моделям без подписки: пишет код, собирает документы, ходит в интернет и запускает команды. Редкий случай, когда «бесплатно» — не триал на неделю.",
        "url": "https://www.workbuddy.ai",
        "access": [
          "app",
          "web"
        ],
        "limits": [
          "DeepSeek и другие модели — бесплатно",
          "Агентные инструменты: файлы, терминал, веб-поиск",
          "Мягкие лимиты, зависят от аккаунта"
        ],
        "limitShort": "DeepSeek бесплатно",
        "models": [
          "DeepSeek",
          "и другие модели"
        ],
        "noCard": true,
        "noSignup": false,
        "generosity": 5,
        "caveat": "Набор моделей и лимиты зависят от аккаунта и региона — актуальный список смотри в самом приложении.",
        "steps": [
          "Скачай WorkBuddy AI с сайта или открой в браузере",
          "Войди в аккаунт",
          "Выбери DeepSeek в списке моделей и работай"
        ],
        "tags": [
          "DeepSeek",
          "агент",
          "без подписки"
        ],
        "featured": true
      },
      {
        "id": "opencode",
        "name": "OpenCode",
        "category": "cli",
        "kicker": "Open-source агент",
        "tagline": "Терминальный агент бесплатный — но бесплатные модели Zen скорее демо",
        "description": "Открытый AI-агент для терминала: читает проект, правит файлы, гоняет тесты. Сам бесплатный, но на бесплатном пуле Zen далеко не уедешь: лимиты там крошечные и работают только из клиента OpenCode. Зато можно подключить OpenRouter :free или локальный Ollama — и вот это уже рабочий вариант.",
        "url": "https://opencode.ai",
        "access": [
          "cli",
          "app"
        ],
        "limits": [
          "Zen-пул: ~10 бесплатных моделей, но лимиты крошечные",
          "Лимит в минуту + дневной потолок; упёрся — 429 FreeUsageLimitError до следующих суток",
          "Бесплатные модели Zen работают только из клиента OpenCode — из сторонних обёрток 429",
          "OpenRouter :free и локальный Ollama — без таких ограничений"
        ],
        "limitShort": "лимиты Zen крошечные",
        "models": [
          "Big Pickle",
          "DeepSeek V4.1 Flash Free",
          "Nemotron 3.5 Lightning Free",
          "MiMo-V2.6-Flash Free"
        ],
        "noCard": true,
        "noSignup": false,
        "generosity": 3,
        "caveat": "На бесплатном пуле Zen долгую задачу не вытянуть: после нескольких запросов агента прилетает 429 FreeUsageLimitError, квота обновляется на следующий день. Официальных цифр лимитов Zen не публикует, а часть моделей обучается на твоих данных. Для реальной работы — платный Go/Zen, ключ OpenRouter с :free-моделями или локальная модель.",
        "steps": [
          "Установи: npm i -g opencode-ai",
          "Запусти opencode и введи /connect",
          "Выбери OpenCode Zen и вставь ключ с opencode.ai/auth",
          "Для стабильной работы добавь /connect OpenRouter с :free-моделями или локальный Ollama"
        ],
        "tags": [
          "open-source",
          "терминал",
          "Zen",
          "BYOK"
        ],
        "sources": [
          {
            "title": "OpenCode Zen — документация (бесплатные модели, ограничения)",
            "url": "https://opencode.ai/docs/zen/"
          },
          {
            "title": "FreeUsageLimitError 429 в deepseek-harness #1455",
            "url": "https://github.com/deepseek-ai/deepseek-harness/discussions/1455"
          }
        ],
        "featured": true
      },
      {
        "id": "google-ai-studio",
        "name": "Google AI Studio",
        "category": "api",
        "kicker": "API · песочница",
        "tagline": "Бесплатный Gemini без карты — но лимиты в 2026-м сильно урезали",
        "description": "AI Studio остаётся главной песочницей Gemini без карты: контекст до 1M токенов и мультимодальность. Но бесплатные лимиты урезали — Flash-модели дают около 20 запросов в день, Flash-Lite — до 500 в день, а Gemma 4 — до 14 400.",
        "url": "https://aistudio.google.com",
        "access": [
          "api",
          "web"
        ],
        "limits": [
          "Gemini 3.5 Flash Lite / 3.1 Flash Lite: ~15 запросов/мин, ~500/день",
          "Gemini 3.8 / 3.6 / 3 Flash и Gemini 4 Hydrogen: ~5 запросов/мин, всего ~20/день",
          "Gemma 4 26B / 31B: ~30 запросов/мин, ~14 400/день",
          "Gemini 4 Argon, 4 Neon, 3.1 Pro в бесплатном тарифе недоступны"
        ],
        "limitShort": "500 запросов/день на Flash-Lite",
        "models": [
          "Gemini 3.5 Flash Lite",
          "Gemini 3.1 Flash Lite",
          "Gemini 3.8 Flash (20/день)",
          "Gemma 4 31B"
        ],
        "noCard": true,
        "noSignup": false,
        "generosity": 4,
        "caveat": "Лимиты урезали: на Flash-моделях — около 20 запросов в день, на Flash-Lite — 500, на Gemma 4 — 14 400. Запросы на бесплатном тарифе могут использоваться для улучшения продуктов Google; привязка биллинга отключает бесплатный тариф. Актуальные цифры — в AI Studio → Rate limits.",
        "steps": [
          "Зайди в Google AI Studio под личным аккаунтом",
          "Нажми Get API key и создай ключ",
          "Сверь лимиты в разделе Rate limits и подставь ключ в любой Gemini- или OpenAI-совместимый клиент"
        ],
        "tags": [
          "Gemini",
          "1M контекст",
          "без карты",
          "Gemma"
        ],
        "sources": [
          {
            "title": "AI Studio — Rate limits (официально)",
            "url": "https://aistudio.google.com/rate-limit"
          },
          {
            "title": "Сводка лимитов Gemini API Free Tier на 12.12.2026",
            "url": "https://www.cnblogs.com/luoluoluo22/p/23950733"
          }
        ],
        "featured": true
      },
      {
        "id": "groq",
        "name": "Groq",
        "category": "api",
        "kicker": "API · сверхбыстрый",
        "tagline": "Открытые модели со скоростью, которую слышно",
        "description": "Groq исполняет Llama, GPT-OSS и Qwen на собственных ускорителях — ответ приходит быстрее, чем дочитываешь вопрос. Бесплатный тариф без карты.",
        "url": "https://console.groq.com",
        "access": [
          "api"
        ],
        "limits": [
          "~30 запросов/мин на модель",
          "~1 000 запросов/день",
          "~200 000 токенов/день на модель"
        ],
        "limitShort": "1 000 запросов/день",
        "models": [
          "gpt-oss-120b",
          "Llama 4",
          "Qwen3",
          "Llama 3.3 70B"
        ],
        "noCard": true,
        "noSignup": false,
        "generosity": 4,
        "caveat": "Лимиты считаются на организацию, а не на ключ — второй ключ не поможет. Модели часто выводят из линейки.",
        "steps": [
          "Зарегистрируйся на console.groq.com",
          "Создай API-ключ в разделе API Keys",
          "Используй base URL https://api.groq.com/openai/v1"
        ],
        "tags": [
          "быстро",
          "Llama",
          "OpenAI-совместимый"
        ],
        "featured": true
      },
      {
        "id": "cerebras",
        "name": "Cerebras",
        "category": "api",
        "kicker": "API · миллион токенов в день",
        "tagline": "Миллион токенов в день — и это не опечатка",
        "description": "Cerebras раздаёт открытые модели с бесплатным лимитом около 1 млн токенов в сутки и скоростью, которой позавидуют платные API. Хорошо подходит для агентов и длинных диалогов.",
        "url": "https://cloud.cerebras.ai",
        "access": [
          "api"
        ],
        "limits": [
          "До ~1 млн токенов/день",
          "~30 запросов/мин",
          "Контекст на бесплатных моделях ограничен (~8K)"
        ],
        "limitShort": "1 млн токенов/день",
        "models": [
          "Qwen3 235B",
          "gpt-oss-120b",
          "Llama 3.x"
        ],
        "noCard": true,
        "noSignup": false,
        "generosity": 4,
        "caveat": "Условия менялись: иногда вместо постоянного тарифа дают $5 на 30 дней с картой. Контекст урезан, перепродажа ключей запрещена.",
        "steps": [
          "Создай аккаунт на cloud.cerebras.ai",
          "Сгенерируй API-ключ",
          "Проверь актуальные лимиты в разделе Limits"
        ],
        "tags": [
          "скорость",
          "1M токенов",
          "Qwen"
        ],
        "featured": true
      },
      {
        "id": "openrouter",
        "name": "OpenRouter",
        "category": "api",
        "kicker": "API · шлюз ко всему",
        "tagline": "Один ключ — десятки бесплатных моделей",
        "description": "OpenRouter объединяет сотни моделей за одним API. Всё, что помечено суффиксом :free, стоит ноль: GLM 5.3, Gemma 4, Nemotron 3 Ultra с контекстом 1M и другие — список обновляется каждую неделю.",
        "url": "https://openrouter.ai",
        "access": [
          "api",
          "web"
        ],
        "limits": [
          "~50 запросов/день без пополнения",
          "~1 000 запросов/день после разовой покупки кредитов на $10",
          "~20 запросов/мин"
        ],
        "limitShort": "50 → 1 000 запросов/день",
        "models": [
          "GLM 5.3 :free",
          "Nemotron 3 Ultra 550B :free",
          "Gemma 4 31B :free",
          "Nemotron 3.5 Lightning :free"
        ],
        "noCard": true,
        "noSignup": false,
        "generosity": 4,
        "caveat": "Линейка :free крутится: модели исчезают без предупреждения, часть провайдеров обучается на промптах. Отрицательный баланс может ломать даже бесплатные запросы.",
        "steps": [
          "Зарегистрируйся на openrouter.ai",
          "Создай API-ключ",
          "Выбирай модели с суффиксом :free или фильтром Free"
        ],
        "tags": [
          "агрегатор",
          "GLM",
          "Gemma",
          "Nemotron"
        ],
        "featured": true
      },
      {
        "id": "mistral",
        "name": "Mistral La Plateforme",
        "category": "api",
        "kicker": "API · 1 млрд токенов в месяц",
        "tagline": "Миллиард токенов в месяц на эксперименты",
        "description": "Бесплатный режим Experiment открывает всю линейку Mistral — от Large 3 до Codestral и Devstral — с лимитом порядка 1 млрд токенов в месяц. Щедрее, чем у большинства платных тарифов.",
        "url": "https://console.mistral.ai",
        "access": [
          "api"
        ],
        "limits": [
          "~1 млрд токенов/месяц",
          "~1 запрос/сек",
          "Все модели каталога, включая Codestral"
        ],
        "limitShort": "1 млрд токенов/мес",
        "models": [
          "Mistral Large 3",
          "Codestral",
          "Devstral"
        ],
        "noCard": true,
        "noSignup": false,
        "generosity": 5,
        "caveat": "Бесплатный режим по умолчанию может использовать данные для обучения — отключи это в настройках приватности. Нужна верификация телефона.",
        "steps": [
          "Создай аккаунт на console.mistral.ai",
          "Активируй бесплатный тариф Experiment",
          "Скопируй API-ключ из раздела API Keys"
        ],
        "tags": [
          "1 млрд токенов",
          "Codestral",
          "Европа"
        ],
        "featured": true
      },
      {
        "id": "qwen-code",
        "name": "Qwen Code",
        "category": "cli",
        "kicker": "CLI-агент · Alibaba",
        "tagline": "Открытый терминальный агент; бесплатный OAuth закрыли — остался стартовый пакет",
        "description": "Qwen Code — форк Gemini CLI под модели Qwen: читает код, правит файлы, гоняет команды. Бесплатный вход через Qwen OAuth закрыли в апреле 2026 года, но сам агент остался бесплатным и открытым: можно взять стартовый пакет Alibaba Cloud Model Studio или подключить бесплатный OpenRouter.",
        "url": "https://github.com/QwenLM/qwen-code",
        "access": [
          "cli"
        ],
        "limits": [
          "CLI бесплатный и open-source",
          "Бесплатный Qwen OAuth закрыт 15 апреля 2026 года",
          "Alibaba Cloud Model Studio: стартовый пакет токенов новым аккаунтам (по обзорам — ~70 млн на 180 дней)",
          "Работает с любым провайдером: OpenRouter :free, DeepSeek, Ollama"
        ],
        "limitShort": "OAuth закрыт; стартовый пакет Alibaba",
        "models": [
          "Qwen3.8 Coder",
          "Qwen3.8 Max",
          "любые через API"
        ],
        "noCard": true,
        "noSignup": false,
        "generosity": 2,
        "caveat": "Бесплатный OAuth отключён: без подписки Qwen Plus/Pro или ключа провайдера агент не запустится. Стартовый пакет Alibaba действует ограниченное время (по обзорам — 180 дней) и требует аккаунта с верификацией телефона. Самый надёжный бесплатный путь — подключить OpenRouter с :free-моделями или локальный Ollama.",
        "steps": [
          "Установи: npm i -g @qwen-code/qwen-code",
          "Запусти qwen и введи /auth",
          "Выбери подписку Qwen, ключ Alibaba Cloud или сторонний провайдер",
          "Для бесплатного варианта подключи OpenRouter с :free-моделями"
        ],
        "tags": [
          "Qwen",
          "терминал",
          "Alibaba",
          "BYOK"
        ],
        "sources": [
          {
            "title": "QwenLM/qwen-code — README и варианты авторизации",
            "url": "https://github.com/QwenLM/qwen-code"
          },
          {
            "title": "Qwen Code: бесплатный OAuth закрыт в апреле 2026",
            "url": "https://www.exploreai.directory/terminal/qwen-code"
          }
        ],
        "featured": false
      },
      {
        "id": "antigravity-cli",
        "name": "Antigravity CLI (agy)",
        "category": "cli",
        "kicker": "CLI-агент · Google",
        "tagline": "Бесплатный терминальный агент, куда переехал Gemini CLI",
        "description": "Мульти-агентный терминальный агент Google. С 18 июня 2026 года именно сюда переехал бесплатный индивидуальный доступ Gemini CLI: личный Google-аккаунт, Gemini 4 Argon и работа из терминала. Старый Gemini CLI теперь только для корпоративных лицензий Code Assist.",
        "url": "https://antigravity.google/product/antigravity-cli",
        "access": [
          "cli"
        ],
        "limits": [
          "Бесплатно с личным Google-аккаунтом",
          "Модели Gemini 4 Argon и другие",
          "Мульти-агентный режим и работа в терминале",
          "Агентный лимит Antigravity в бесплатном тарифе — ~60 запросов/мин, ~100/день"
        ],
        "limitShort": "бесплатно с аккаунтом Google",
        "models": [
          "Gemini 4 Argon",
          "Gemini 3.x",
          "Claude Sonnet"
        ],
        "noCard": true,
        "noSignup": false,
        "generosity": 4,
        "caveat": "Лимиты бесплатного доступа Google не публикует и меняет без предупреждения (по сводке AI Studio на 12.12.2026 — около 100 запросов в день на агента). Корпоративные аккаунты и Gemini Code Assist Enterprise идут отдельным путём.",
        "steps": [
          "Скачай Antigravity CLI с antigravity.google/download",
          "Установи и запусти agy в папке проекта",
          "Войди через личный Google-аккаунт"
        ],
        "tags": [
          "Google",
          "терминал",
          "Gemini 4"
        ],
        "sources": [
          {
            "title": "Gemini CLI README: бесплатный доступ переехал в Antigravity CLI (18.06.2026)",
            "url": "https://github.com/google-gemini/gemini-cli"
          },
          {
            "title": "Antigravity CLI",
            "url": "https://antigravity.google/product/antigravity-cli"
          }
        ],
        "featured": false
      },
      {
        "id": "github-copilot",
        "name": "GitHub Copilot Free",
        "category": "ide",
        "kicker": "IDE-плагин · GitHub",
        "tagline": "Бесплатный Copilot для всех — с честными лимитами",
        "description": "Free-тариф GitHub Copilot даёт 2 000 автодополнений и 50 запросов к чату в месяц. Модель выбирается автоматически, но для повседневного автокомплита этого хватает.",
        "url": "https://github.com/features/copilot",
        "access": [
          "ide",
          "cli",
          "web"
        ],
        "limits": [
          "2 000 автодополнений/месяц",
          "50 запросов к чату/месяц",
          "Только автоматический выбор модели"
        ],
        "limitShort": "2 000 автодополнений/мес",
        "models": [
          "авто-выбор: GPT, Claude, Gemini"
        ],
        "noCard": true,
        "noSignup": false,
        "generosity": 3,
        "caveat": "Сторонние агенты (OpenCode и подобные) в Free не подключаются. Premium-запросы и выбор модели — только на платных тарифах.",
        "steps": [
          "Войди в GitHub-аккаунт",
          "Установи расширение Copilot в VS Code или JetBrains",
          "Активируй Free-план на github.com/features/copilot"
        ],
        "tags": [
          "автокомплит",
          "VS Code",
          "GitHub"
        ],
        "sources": [
          {
            "title": "GitHub Copilot — планы и лимиты Free (документация)",
            "url": "https://docs.github.com/ru/copilot/get-started/plans"
          }
        ],
        "featured": false
      },
      {
        "id": "antigravity",
        "name": "Google Antigravity",
        "category": "ide",
        "kicker": "Агентная IDE · Google",
        "tagline": "Агентная IDE от Google: сюда же переехал бесплатный Gemini CLI",
        "description": "Antigravity — редактор, где агенты сами открывают браузер, пишут код и проверяют результат. Для личных аккаунтов Google доступ бесплатный, а после 18 июня 2026 года сюда же переехал и бесплатный индивидуальный доступ Gemini CLI (терминальная версия — Antigravity CLI, agy).",
        "url": "https://antigravity.google",
        "access": [
          "ide",
          "cli"
        ],
        "limits": [
          "Бесплатно для личных аккаунтов Google",
          "Модели Gemini 4 Argon / 3.x и Claude Sonnet",
          "Агентный лимит бесплатного тарифа — ~60 запросов/мин, ~100/день (сводка на 12.12.2026)"
        ],
        "limitShort": "бесплатно, ~100 запросов/день",
        "models": [
          "Gemini 4 Argon",
          "Gemini 3.x",
          "Claude Sonnet"
        ],
        "noCard": true,
        "noSignup": false,
        "generosity": 3,
        "caveat": "Бесплатные лимиты Google не публикует и периодически меняет; доступность по странам ограничена, продукт в статусе превью. Старый Gemini CLI больше не бесплатный — только корпоративные лицензии Code Assist.",
        "steps": [
          "Скачай Antigravity с antigravity.google (или CLI — agy)",
          "Войди через личный Google-аккаунт",
          "Открой панель агента и дай задачу"
        ],
        "tags": [
          "Google",
          "Gemini 4",
          "агент",
          "превью"
        ],
        "sources": [
          {
            "title": "Antigravity",
            "url": "https://antigravity.google"
          },
          {
            "title": "Сводка лимитов AI Studio Free Tier на 12.12.2026",
            "url": "https://www.cnblogs.com/luoluoluo22/p/23950733"
          }
        ],
        "featured": false
      },
      {
        "id": "kiro",
        "name": "Kiro",
        "category": "ide",
        "kicker": "Агентная IDE · AWS",
        "tagline": "Спецификации вместо промптов — и бесплатный старт",
        "description": "Kiro от AWS делает ставку на spec-driven разработку: сначала требования и план, потом код. На бесплатном тарифе есть ограниченное число агентных запросов к Claude.",
        "url": "https://kiro.dev",
        "access": [
          "ide"
        ],
        "limits": [
          "Бесплатный тариф с ограниченными агентными запросами",
          "Модели Claude Sonnet",
          "Spec-режим и хуки"
        ],
        "limitShort": "бесплатный тариф",
        "models": [
          "Claude Sonnet"
        ],
        "noCard": true,
        "noSignup": false,
        "generosity": 2,
        "caveat": "После исчерпания бесплатных запросов придётся ждать обновления лимита или переходить на платный план.",
        "steps": [
          "Скачай Kiro с kiro.dev",
          "Войди через GitHub или AWS",
          "Создай spec и запусти агента"
        ],
        "tags": [
          "AWS",
          "Claude",
          "spec-driven"
        ],
        "featured": false
      },
      {
        "id": "windsurf",
        "name": "Windsurf",
        "category": "ide",
        "kicker": "AI-редактор",
        "tagline": "Cascade-агент с бесплатным стартовым запасом",
        "description": "Windsurf — редактор с агентом Cascade, который правит проект целиком. Бесплатный план даёт ограниченный запас кредитов на премиум-модели и доступ к лёгким моделям без доплаты.",
        "url": "https://windsurf.com",
        "access": [
          "ide"
        ],
        "limits": [
          "Ограниченные кредиты на премиум-модели",
          "Лёгкие модели — бесплатно",
          "Cascade-агент в редакторе"
        ],
        "limitShort": "кредиты на старт",
        "models": [
          "SWE-1.5",
          "Claude Sonnet",
          "GPT"
        ],
        "noCard": true,
        "noSignup": false,
        "generosity": 2,
        "caveat": "Кредиты быстро сгорают на агентных задачах; точные лимиты зависят от текущего тарифа.",
        "steps": [
          "Скачай Windsurf",
          "Создай аккаунт",
          "Открой Cascade и опиши задачу"
        ],
        "tags": [
          "Cascade",
          "редактор"
        ],
        "featured": false
      },
      {
        "id": "cursor",
        "name": "Cursor",
        "category": "ide",
        "kicker": "AI-редактор",
        "tagline": "Hobby-план для знакомства с агентом",
        "description": "Cursor — самый популярный AI-редактор, но бесплатный Hobby-план довольно скромный: пара недель агентных запросов и ограниченный Tab-автокомплит.",
        "url": "https://cursor.com",
        "access": [
          "ide"
        ],
        "limits": [
          "Ограниченные agent-запросы",
          "Ограниченный Tab-автокомплит",
          "Чат с базовыми моделями"
        ],
        "limitShort": "Hobby-план",
        "models": [
          "Composer",
          "Claude",
          "GPT"
        ],
        "noCard": true,
        "noSignup": false,
        "generosity": 1,
        "caveat": "Для реальной работы бесплатного тарифа почти всегда не хватает — это скорее тест-драйв.",
        "steps": [
          "Скачай Cursor",
          "Войди и выбери Hobby-план",
          "Попробуй Tab и Agent"
        ],
        "tags": [
          "редактор",
          "агент"
        ],
        "featured": false
      },
      {
        "id": "trae",
        "name": "Trae",
        "category": "ide",
        "kicker": "AI-редактор · ByteDance",
        "tagline": "Бесплатный агентный редактор с сильными моделями",
        "description": "Trae от ByteDance раздаёт агентный редактор с доступом к сильным моделям (Claude, GPT) на бесплатном тарифе. Хороший вариант, если нужен полноценный агент без подписки.",
        "url": "https://trae.ai",
        "access": [
          "ide"
        ],
        "limits": [
          "Бесплатный тариф с лимитами на запросы",
          "Модели Claude и GPT",
          "Builder-агент"
        ],
        "limitShort": "бесплатный тариф",
        "models": [
          "Claude Sonnet",
          "GPT",
          "DeepSeek"
        ],
        "noCard": true,
        "noSignup": false,
        "generosity": 3,
        "caveat": "Набор моделей и лимиты зависят от региона и периодически меняются; интерфейс частично на китайском.",
        "steps": [
          "Скачай Trae с trae.ai",
          "Войди через Google или GitHub",
          "Открой Builder и опиши проект"
        ],
        "tags": [
          "ByteDance",
          "Claude",
          "GPT"
        ],
        "featured": false
      },
      {
        "id": "cline",
        "name": "Cline",
        "category": "ide",
        "kicker": "Open-source расширение",
        "tagline": "Агент в VS Code, которому нужен только ключ",
        "description": "Cline — открытое расширение для VS Code: планирует, редактирует файлы, запускает команды. Само бесплатное, а модели подключаются через бесплатные API из этой подборки.",
        "url": "https://cline.bot",
        "access": [
          "ide"
        ],
        "limits": [
          "Расширение бесплатно",
          "BYOK: любые OpenAI-совместимые API",
          "Поддержка локальных моделей"
        ],
        "limitShort": "бесплатно + свой ключ",
        "models": [
          "любые через API",
          "локальные через Ollama"
        ],
        "noCard": true,
        "noSignup": true,
        "generosity": 3,
        "caveat": "Без ключа или локальной модели работать не будет. Расход токенов зависит от выбранного провайдера.",
        "steps": [
          "Установи расширение Cline в VS Code",
          "Выбери провайдера: Groq, OpenRouter, Ollama…",
          "Вставь бесплатный ключ и дай задачу"
        ],
        "tags": [
          "VS Code",
          "open-source",
          "BYOK"
        ],
        "featured": false
      },
      {
        "id": "kilo-code",
        "name": "Kilo Code",
        "category": "ide",
        "kicker": "Open-source расширение",
        "tagline": "Бесплатные :free-модели прямо в редакторе",
        "description": "Kilo Code — форк Cline с собственными бесплатными маршрутами к моделям. Можно стартовать вообще без ключей, а потом подключить своих провайдеров.",
        "url": "https://kilocode.ai",
        "access": [
          "ide"
        ],
        "limits": [
          "Бесплатные :free-маршруты моделей",
          "Ограниченные стартовые кредиты",
          "Работа с любым API-ключом"
        ],
        "limitShort": ":free-модели в редакторе",
        "models": [
          "Qwen",
          "GLM",
          "DeepSeek",
          "Nemotron"
        ],
        "noCard": true,
        "noSignup": true,
        "generosity": 3,
        "caveat": "Бесплатные маршруты могут быть перегружены или отключаться; стабильность гарантирует только платный провайдер.",
        "steps": [
          "Установи Kilo Code из маркетплейса VS Code",
          "Выбери бесплатный маршрут в списке моделей",
          "Начни с простой задачи"
        ],
        "tags": [
          "VS Code",
          "open-source",
          "free-маршруты"
        ],
        "featured": false
      },
      {
        "id": "deepseek",
        "name": "DeepSeek",
        "category": "chat",
        "kicker": "Чат-бот",
        "tagline": "Бесплатный чат DeepSeek — но уже с дневной квотой",
        "description": "Официальный чат DeepSeek (веб и приложение) остаётся бесплатным, но с ноября 2026 года у бесплатных пользователей появились ограничения: дневная квота диалогов, ввод до ~40 000 знаков за раз и запрет продолжать длинные диалоги, простаивавшие 7+ дней. При исчерпании квоты — «сервер занят, лимит достигнут» до следующих суток.",
        "url": "https://chat.deepseek.com",
        "access": [
          "web",
          "app"
        ],
        "limits": [
          "Дневная квота диалогов: упёрся — ждёшь до следующих суток",
          "Одно сообщение — до ~40 000 знаков",
          "Длинные диалоги без активности 7+ дней не продолжить",
          "API — отдельно: по токенам, новым аккаунтам разовый грант ~5M токенов"
        ],
        "limitShort": "дневная квота диалогов",
        "models": [
          "DeepSeek V4",
          "DeepSeek R2"
        ],
        "noCard": true,
        "noSignup": false,
        "generosity": 3,
        "caveat": "С 16 ноября 2026 года DeepSeek ограничил бесплатный чат в вебе и приложении: дневная квота, лимит ввода и «заморозка» старых диалогов. Платного тарифа, снимающего лимит, нет — ждёшь следующих суток. API-ключи эти ограничения не затрагивают, но API платный по токенам.",
        "steps": [
          "Открой chat.deepseek.com или скачай приложение",
          "Войди по email или Google",
          "Дроби длинные задачи на короткие диалоги — дневная квота одна"
        ],
        "tags": [
          "DeepSeek",
          "1M контекст",
          "чат",
          "квота"
        ],
        "sources": [
          {
            "title": "Разбор ограничений DeepSeek для бесплатных пользователей (ноябрь 2026)",
            "url": "https://www.zhihu.com/question/2105339969564827779"
          },
          {
            "title": "DeepSeek API Docs — Rate Limits",
            "url": "https://api-docs.deepseek.com/quick_start/rate_limit"
          }
        ],
        "featured": true
      },
      {
        "id": "qwen-chat",
        "name": "Qwen Chat",
        "category": "chat",
        "kicker": "Чат-бот · Alibaba",
        "tagline": "Qwen3.8 бесплатно: текст, картинки, видео",
        "description": "Qwen Chat от Alibaba — бесплатный доступ к флагманским моделям Qwen3.8: диалог, генерация изображений и видео, работа с документами. Один из самых недооценённых бесплатных ассистентов.",
        "url": "https://chat.qwen.ai",
        "access": [
          "web",
          "app"
        ],
        "limits": [
          "Бесплатный чат без подписки",
          "Qwen3.8 Max / Plus",
          "Генерация изображений и видео"
        ],
        "limitShort": "Qwen3.8 бесплатно",
        "models": [
          "Qwen3.8 Max",
          "Qwen3.8 Plus",
          "Qwen3.8 Coder"
        ],
        "noCard": true,
        "noSignup": false,
        "generosity": 5,
        "caveat": "Лимиты на генерации медиа ограничены; в часы пик скорость ниже.",
        "steps": [
          "Открой chat.qwen.ai",
          "Войди через Google или email",
          "Выбери модель в переключателе сверху"
        ],
        "tags": [
          "Qwen",
          "Alibaba",
          "картинки"
        ],
        "featured": false
      },
      {
        "id": "kimi",
        "name": "Kimi",
        "category": "chat",
        "kicker": "Чат-бот · Moonshot AI",
        "tagline": "Kimi K2.7: длинный контекст и бесплатный вход",
        "description": "Kimi от Moonshot AI бесплатен в чате и приложении: сильная модель с большим контекстом, режим глубокого исследования и работа с файлами. API — отдельно, с собственными лимитами.",
        "url": "https://kimi.com",
        "access": [
          "web",
          "app"
        ],
        "limits": [
          "Бесплатный чат",
          "Большой контекст (до 256K)",
          "Агентный режим и поиск в интернете"
        ],
        "limitShort": "бесплатный чат",
        "models": [
          "Kimi K2.7",
          "Kimi K3"
        ],
        "noCard": true,
        "noSignup": false,
        "generosity": 4,
        "caveat": "При высокой нагрузке включаются очереди; у агентного режима могут быть отдельные лимиты.",
        "steps": [
          "Открой kimi.com или скачай приложение",
          "Войди по email или Google",
          "Загрузи файл или задай вопрос"
        ],
        "tags": [
          "Kimi",
          "длинный контекст"
        ],
        "featured": false
      },
      {
        "id": "duckduckgo-ai",
        "name": "DuckDuckGo AI Chat",
        "category": "chat",
        "kicker": "Анонимный чат",
        "tagline": "ИИ без регистрации: пришёл, спросил, ушёл",
        "description": "Самый простой способ пощупать GPT, Claude, Llama и Mistral без аккаунта и ключей. Промпты не используются для обучения, но есть лимит на число сообщений.",
        "url": "https://duckduckgo.com/aichat",
        "access": [
          "web"
        ],
        "limits": [
          "Без регистрации и карты",
          "Несколько моделей на выбор",
          "Ограниченное число сообщений в день"
        ],
        "limitShort": "без регистрации",
        "models": [
          "GPT",
          "Claude",
          "Llama",
          "Mistral"
        ],
        "noCard": true,
        "noSignup": true,
        "generosity": 3,
        "caveat": "Лимит сообщений и набор моделей зависят от провайдера и могут меняться; история чатов не сохраняется надолго.",
        "steps": [
          "Открой duckduckgo.com/aichat",
          "Выбери модель",
          "Задавай вопрос — аккаунт не нужен"
        ],
        "tags": [
          "анонимно",
          "без регистрации",
          "GPT"
        ],
        "featured": false
      },
      {
        "id": "copilot-ms",
        "name": "Microsoft Copilot",
        "category": "chat",
        "kicker": "Ассистент",
        "tagline": "Бесплатный Copilot с голосом и картинками",
        "description": "Microsoft Copilot бесплатен в вебе, Windows и мобильных приложениях: модели уровня GPT-5, генерация изображений, голосовой режим и поиск в интернете. Хороший универсальный ассистент на каждый день.",
        "url": "https://copilot.microsoft.com",
        "access": [
          "web",
          "app"
        ],
        "limits": [
          "Бесплатный чат без карты",
          "Генерация изображений",
          "Голосовой режим и поиск"
        ],
        "limitShort": "бесплатный ассистент",
        "models": [
          "GPT-5.x",
          "Copilot-модели"
        ],
        "noCard": true,
        "noSignup": false,
        "generosity": 4,
        "caveat": "В часы нагрузки приоритет у подписчиков Copilot Pro; часть функций доступна только в отдельных странах.",
        "steps": [
          "Открой copilot.microsoft.com или приложение",
          "Войди в Microsoft-аккаунт",
          "Общайся голосом или текстом"
        ],
        "tags": [
          "Microsoft",
          "GPT",
          "картинки"
        ],
        "featured": false
      },
      {
        "id": "gemini-app",
        "name": "Gemini",
        "category": "chat",
        "kicker": "Ассистент · Google",
        "tagline": "Gemini 3 бесплатно в приложении Google",
        "description": "Бесплатный тариф Gemini даёт доступ к Gemini 3 Flash с лимитами на сообщения, генерацию картинок и работу с документами. Глубокое исследование и Pro-модели — с ограничениями.",
        "url": "https://gemini.google.com",
        "access": [
          "web",
          "app"
        ],
        "limits": [
          "Бесплатный доступ к Gemini 3 Flash",
          "Лимиты на сообщения в день",
          "Генерация изображений включена"
        ],
        "limitShort": "Gemini 3 бесплатно",
        "models": [
          "Gemini 3 Flash",
          "Gemini 2.5 Pro (лимит)"
        ],
        "noCard": true,
        "noSignup": false,
        "generosity": 4,
        "caveat": "После исчерпания дневного лимита чат переключается на базовую модель или ждёт следующих суток.",
        "steps": [
          "Открой gemini.google.com",
          "Войди в Google-аккаунт",
          "Пиши запрос или прикрепляй файл"
        ],
        "tags": [
          "Google",
          "Gemini",
          "мультимодальность"
        ],
        "featured": false
      },
      {
        "id": "chatgpt",
        "name": "ChatGPT",
        "category": "chat",
        "kicker": "Чат-бот · OpenAI",
        "tagline": "Бесплатный ChatGPT с разумными ограничениями",
        "description": "ChatGPT на бесплатном плане даёт доступ к младшей модели GPT-6 Luna, ограниченному числу сообщений и базовым инструментам. Для повседневных вопросов хватает, для агентов — нет.",
        "url": "https://chatgpt.com",
        "access": [
          "web",
          "app"
        ],
        "limits": [
          "Ограниченное число сообщений",
          "Модель GPT-6 Luna",
          "Часть инструментов только в Plus"
        ],
        "limitShort": "бесплатный план",
        "models": [
          "GPT-6 Luna"
        ],
        "noCard": true,
        "noSignup": false,
        "generosity": 3,
        "caveat": "Лимит сообщений обновляется раз в несколько часов; доступ к старшим моделям и агентным режимам — только на платных планах.",
        "steps": [
          "Открой chatgpt.com",
          "Войди или зарегистрируйся",
          "Используй GPT-6 Luna по умолчанию"
        ],
        "tags": [
          "OpenAI",
          "GPT",
          "чат"
        ],
        "featured": false
      },
      {
        "id": "claude-free",
        "name": "Claude",
        "category": "chat",
        "kicker": "Чат-бот · Anthropic",
        "tagline": "Claude Sonnet бесплатно — до исчерпания лимита",
        "description": "Бесплатный тариф Claude даёт ограниченное число сообщений в день с моделью Sonnet, зато с сильным письмом, анализом кода и загрузкой файлов. Отличный вариант, когда нужно качество текста.",
        "url": "https://claude.ai",
        "access": [
          "web",
          "app"
        ],
        "limits": [
          "Ограниченное число сообщений в день",
          "Модель Sonnet",
          "Загрузка файлов и артефакты"
        ],
        "limitShort": "Sonnet с лимитом",
        "models": [
          "Claude Sonnet"
        ],
        "noCard": true,
        "noSignup": false,
        "generosity": 3,
        "caveat": "Лимит восстанавливается раз в несколько часов; Opus и расширенные агентные режимы недоступны без подписки.",
        "steps": [
          "Открой claude.ai",
          "Войди по email или Google",
          "Начни чат с Sonnet"
        ],
        "tags": [
          "Anthropic",
          "тексты",
          "код"
        ],
        "featured": false
      },
      {
        "id": "le-chat",
        "name": "Le Chat",
        "category": "chat",
        "kicker": "Чат-бот · Mistral",
        "tagline": "Быстрый европейский ассистент без жёстких лимитов",
        "description": "Le Chat — бесплатный ассистент на моделях Mistral Large 3 и Codestral: быстрые ответы, поиск в интернете, генерация изображений и режим Flash Answers практически без ограничений.",
        "url": "https://chat.mistral.ai",
        "access": [
          "web",
          "app"
        ],
        "limits": [
          "Бесплатный чат",
          "Mistral Large 3 и Codestral",
          "Поиск в интернете и генерация картинок"
        ],
        "limitShort": "почти без лимитов",
        "models": [
          "Mistral Large 3",
          "Codestral"
        ],
        "noCard": true,
        "noSignup": false,
        "generosity": 4,
        "caveat": "Некоторые продвинутые функции и большие объёмы доступны только в Pro-подписке.",
        "steps": [
          "Открой chat.mistral.ai",
          "Войди через Google или email",
          "Попробуй Flash Answers для быстрых ответов"
        ],
        "tags": [
          "Mistral",
          "Европа",
          "поиск"
        ],
        "featured": false
      },
      {
        "id": "gigachat",
        "name": "GigaChat",
        "category": "chat",
        "kicker": "Чат-бот · Россия",
        "tagline": "GigaChat бесплатно в вебе и приложении",
        "description": "GigaChat от Сбера бесплатен в веб-версии и мобильном приложении: диалоги, генерация изображений и работа с документами на русском. Для API есть отдельный бесплатный тариф с лимитами.",
        "url": "https://giga.chat",
        "access": [
          "web",
          "app",
          "api"
        ],
        "limits": [
          "Бесплатный чат в вебе и приложении",
          "Генерация изображений Kandinsky",
          "API: бесплатный тариф с лимитами"
        ],
        "limitShort": "бесплатный чат",
        "models": [
          "GigaChat Max",
          "GigaChat Pro"
        ],
        "noCard": true,
        "noSignup": false,
        "generosity": 3,
        "caveat": "Для API-доступа нужен аккаунт физлица или ИП и отдельная регистрация в студии; лимиты бесплатного тарифа небольшие.",
        "steps": [
          "Открой giga.chat или скачай приложение",
          "Войди по номеру телефона",
          "Задай вопрос или сгенерируй картинку"
        ],
        "tags": [
          "Сбер",
          "русский язык",
          "Россия"
        ],
        "featured": false
      },
      {
        "id": "colab",
        "name": "Google Colab",
        "category": "cloud",
        "kicker": "GPU в браузере",
        "tagline": "Бесплатная T4 для твоих моделей",
        "description": "Google Colab даёт бесплатный GPU Tesla T4 и около 12 часов сессии в браузере. Идеально, чтобы запустить открытую модель, дообучить LoRA или прогнать пайплайн.",
        "url": "https://colab.research.google.com",
        "access": [
          "web"
        ],
        "limits": [
          "Tesla T4 бесплатно (лимит часов)",
          "Сессии до ~12 часов",
          "Диск ~100 ГБ"
        ],
        "limitShort": "T4 бесплатно",
        "models": [
          "любые open-source модели"
        ],
        "noCard": true,
        "noSignup": false,
        "generosity": 4,
        "caveat": "Доступность GPU не гарантирована: в часы пик могут дать только CPU. Долгие сессии отключаются.",
        "steps": [
          "Открой colab.research.google.com",
          "Создай ноутбук",
          "Runtime → Change runtime type → T4 GPU"
        ],
        "tags": [
          "GPU",
          "T4",
          "ноутбуки"
        ],
        "featured": false
      },
      {
        "id": "kaggle",
        "name": "Kaggle Notebooks",
        "category": "cloud",
        "kicker": "GPU · 30 часов в неделю",
        "tagline": "P100 и T4x2 на 30 часов в неделю",
        "description": "Kaggle Notebooks бесплатно выделяют до 30 часов GPU в неделю (P100 или 2×T4) и 20 часов TPU. Плюс огромные датасеты и окружение, готовое к ML.",
        "url": "https://www.kaggle.com/code",
        "access": [
          "web"
        ],
        "limits": [
          "~30 часов GPU/неделю",
          "P100 или 2×T4",
          "~20 часов TPU/неделю"
        ],
        "limitShort": "30 ч GPU в неделю",
        "models": [
          "любые open-source модели"
        ],
        "noCard": true,
        "noSignup": false,
        "generosity": 4,
        "caveat": "Нужна верификация телефона для GPU; сессия ограничена 9–12 часами, окружение сбрасывается.",
        "steps": [
          "Зарегистрируйся на kaggle.com",
          "Создай Notebook",
          "Включи GPU в настройках сессии"
        ],
        "tags": [
          "GPU",
          "TPU",
          "датасеты"
        ],
        "featured": false
      },
      {
        "id": "codespaces",
        "name": "GitHub Codespaces",
        "category": "cloud",
        "kicker": "Облачная разработка",
        "tagline": "120 часов в месяц в облачной VS Code",
        "description": "GitHub Codespaces даёт бесплатно 120 core-часов и 15 ГБ хранилища в месяц — полноценная VS Code в браузере с терминалом. Удобно для агентов и экспериментов, когда не хочется ставить окружение.",
        "url": "https://github.com/codespaces",
        "access": [
          "web",
          "ide"
        ],
        "limits": [
          "120 core-часов/месяц",
          "15 ГБ хранилища",
          "Машины 2–4 ядра"
        ],
        "limitShort": "120 часов/мес",
        "models": [
          "любые расширения и CLI"
        ],
        "noCard": true,
        "noSignup": false,
        "generosity": 3,
        "caveat": "Часы сгорают, пока машина запущена; для больших проектов 120 часов хватит ненадолго.",
        "steps": [
          "Открой github.com/codespaces",
          "Создай Codespace из репозитория или шаблона",
          "Работай в браузере или подключи VS Code"
        ],
        "tags": [
          "VS Code",
          "облако",
          "GitHub"
        ],
        "featured": false
      },
      {
        "id": "ollama",
        "name": "Ollama",
        "category": "local",
        "kicker": "Локально · без лимитов",
        "tagline": "Вообще без лимитов — но нужна видеокарта",
        "description": "Ollama поднимает открытые модели (Qwen, DeepSeek, GLM, Llama) одной командой и отдаёт OpenAI-совместимый API на localhost. Никаких квот, ключей и утечек кода — только железо.",
        "url": "https://ollama.com",
        "access": [
          "cli",
          "local"
        ],
        "limits": [
          "Без лимитов и оплаты",
          "OpenAI-совместимый API на localhost:11434",
          "Модели от 0.5B до 70B+"
        ],
        "limitShort": "без лимитов",
        "models": [
          "Qwen3.8",
          "DeepSeek V4",
          "GLM",
          "Llama"
        ],
        "noCard": true,
        "noSignup": true,
        "generosity": 5,
        "caveat": "Для агентов нужно 16+ ГБ видеопамяти, иначе модель будет тормозить или ошибаться в вызовах инструментов. Качество зависит от размера модели.",
        "steps": [
          "Скачай Ollama с ollama.com",
          "В терминале: ollama run qwen3.8:27b",
          "Подключи к OpenCode, Cline или чему угодно по localhost:11434"
        ],
        "tags": [
          "локально",
          "приватность",
          "open-source"
        ],
        "featured": true
      },
      {
        "id": "lm-studio",
        "name": "LM Studio",
        "category": "local",
        "kicker": "Локально · GUI",
        "tagline": "Локальные модели в красивом приложении",
        "description": "LM Studio — приложение с графическим интерфейсом для запуска моделей из Hugging Face: каталог, чат, сервер с OpenAI-совместимым API и оценка «влезет ли на твою видеокарту». Бесплатно для личного использования.",
        "url": "https://lmstudio.ai",
        "access": [
          "app",
          "local"
        ],
        "limits": [
          "Бесплатно для дома",
          "Локальный API на 127.0.0.1:1234",
          "Каталог GGUF-моделей"
        ],
        "limitShort": "бесплатно локально",
        "models": [
          "любые GGUF из Hugging Face"
        ],
        "noCard": true,
        "noSignup": true,
        "generosity": 4,
        "caveat": "Коммерческое использование в компании требует отдельной лицензии; производительность упирается в железо.",
        "steps": [
          "Скачай LM Studio",
          "Найди модель в каталоге и скачай",
          "Запусти локальный сервер и подключай агентов"
        ],
        "tags": [
          "локально",
          "GUI",
          "GGUF"
        ],
        "featured": false
      },
      {
        "id": "nvidia-nim",
        "name": "NVIDIA NIM",
        "category": "api",
        "kicker": "API · NVIDIA",
        "tagline": "Kimi, DeepSeek и другие — бесплатно для прототипов",
        "description": "NVIDIA NIM даёт бесплатный доступ к каталогу больших моделей (Kimi K3, DeepSeek V4 Pro и другие) через OpenAI-совместимый API. Официальных лимитов не публикуют, но прототипирование и исследования — можно.",
        "url": "https://build.nvidia.com",
        "access": [
          "api"
        ],
        "limits": [
          "Бесплатно для прототипирования",
          "~40 запросов/мин (неофициально)",
          "Лимиты по токенам не публикуются"
        ],
        "limitShort": "прототипы бесплатно",
        "models": [
          "Kimi K3",
          "DeepSeek V4 Pro",
          "Nemotron"
        ],
        "noCard": true,
        "noSignup": false,
        "generosity": 3,
        "caveat": "Только прототипирование и тесты, не продакшн. Модели и условия меняются без предупреждения.",
        "steps": [
          "Зарегистрируйся на build.nvidia.com",
          "Выбери модель и нажми Get API Key",
          "Используй base URL https://integrate.api.nvidia.com/v1"
        ],
        "tags": [
          "NVIDIA",
          "Kimi",
          "DeepSeek"
        ],
        "featured": false
      },
      {
        "id": "cloudflare",
        "name": "Cloudflare Workers AI",
        "category": "api",
        "kicker": "API · edge-платформа",
        "tagline": "10 000 нейронов в день на периферии",
        "description": "Cloudflare Workers AI раздаёт бесплатные 10 000 «нейронов» в сутки — это сотни запросов к Llama, GPT-OSS, Kimi и GLM прямо из Workers или по REST API.",
        "url": "https://developers.cloudflare.com/workers-ai/",
        "access": [
          "api"
        ],
        "limits": [
          "10 000 Neurons/день",
          "~300 запросов/мин",
          "Модели Llama, GPT-OSS, Kimi, GLM"
        ],
        "limitShort": "10 000 нейронов/день",
        "models": [
          "gpt-oss-120b",
          "Llama 3.3 70B",
          "Kimi K2",
          "GLM-4.7"
        ],
        "noCard": true,
        "noSignup": false,
        "generosity": 3,
        "caveat": "Свежие модели обычно платные; нейроны — абстрактная единица, и сложные модели расходуют их быстрее.",
        "steps": [
          "Создай аккаунт Cloudflare",
          "Включи Workers AI и создай API-токен",
          "Отправляй запросы на https://api.cloudflare.com/client/v4/accounts/{id}/ai/run/{model}"
        ],
        "tags": [
          "Cloudflare",
          "edge",
          "Llama"
        ],
        "featured": false
      },
      {
        "id": "zai",
        "name": "Z.ai (GLM)",
        "category": "api",
        "kicker": "API · GLM Flash",
        "tagline": "GLM-5.3 Flash бесплатно на постоянной основе",
        "description": "Z.ai (Zhipu) держит Flash-модели GLM на нулевой цене: около 1 000 запросов в день, один одновременный запрос. Один из немногих бесплатных тарифов, который реально не «промо» на неделю.",
        "url": "https://docs.z.ai",
        "access": [
          "api"
        ],
        "limits": [
          "~1 000 запросов/день",
          "Параллельность 1",
          "Только Flash-модели"
        ],
        "limitShort": "1 000 запросов/день",
        "models": [
          "GLM-4.7-Flash",
          "GLM-4.5-Flash"
        ],
        "noCard": true,
        "noSignup": false,
        "generosity": 3,
        "caveat": "Бесплатные модели — с оговоркой о некоммерческом использовании; скорость ограничена одним запросом одновременно.",
        "steps": [
          "Зарегистрируйся на z.ai",
          "Создай API-ключ",
          "Используй base URL https://api.z.ai/api/paas/v4"
        ],
        "tags": [
          "GLM",
          "Zhipu",
          "Flash"
        ],
        "featured": false
      },
      {
        "id": "cohere",
        "name": "Cohere",
        "category": "api",
        "kicker": "API · пробный ключ",
        "tagline": "Command A на пробном ключе",
        "description": "Cohere даёт trial-ключ с доступом к чат-моделям Command: около 20 запросов в минуту и 1 000 вызовов в месяц. Хороший вариант для RAG и прототипов поиска по документам.",
        "url": "https://dashboard.cohere.com",
        "access": [
          "api"
        ],
        "limits": [
          "~20 запросов/мин",
          "~1 000 вызовов/месяц",
          "Модели Command"
        ],
        "limitShort": "1 000 вызовов/мес",
        "models": [
          "Command A",
          "Command R+"
        ],
        "noCard": true,
        "noSignup": false,
        "generosity": 2,
        "caveat": "Trial-ключ запрещено использовать в продакшене и коммерческих проектах.",
        "steps": [
          "Зарегистрируйся на dashboard.cohere.com",
          "Скопируй Trial API key",
          "Вызывай Chat API с этим ключом"
        ],
        "tags": [
          "RAG",
          "Command",
          "trial"
        ],
        "featured": false
      },
      {
        "id": "sambanova",
        "name": "SambaNova Cloud",
        "category": "api",
        "kicker": "API · быстрый инференс",
        "tagline": "20 запросов в день — но каких!",
        "description": "SambaNova Cloud бесплатно отдаёт DeepSeek, Llama 3.3 и GPT-OSS с очень высокой скоростью. Лимит скромный — 20 запросов и 200K токенов в день, зато для тестов и демо этого хватает.",
        "url": "https://cloud.sambanova.ai",
        "access": [
          "api"
        ],
        "limits": [
          "~20 запросов/день",
          "~200 000 токенов/день",
          "~20 запросов/мин"
        ],
        "limitShort": "200K токенов/день",
        "models": [
          "DeepSeek-V3.1",
          "Llama 3.3 70B",
          "gpt-oss-120b"
        ],
        "noCard": true,
        "noSignup": false,
        "generosity": 2,
        "caveat": "20 запросов в день — это действительно тестовый бюджет, для агентов не хватит.",
        "steps": [
          "Зарегистрируйся на cloud.sambanova.ai",
          "Создай API-ключ",
          "Используй OpenAI-совместимый эндпоинт"
        ],
        "tags": [
          "DeepSeek",
          "Llama",
          "скорость"
        ],
        "featured": false
      },
      {
        "id": "huggingface",
        "name": "Hugging Face",
        "category": "api",
        "kicker": "API · Inference Providers",
        "tagline": "Хаб моделей с бесплатными кредитами",
        "description": "Hugging Face даёт небольшой ежемесячный кредит на Inference Providers и бесплатный доступ к части моделей через Spaces. Удобно, когда нужно быстро попробовать свежую открытую модель.",
        "url": "https://huggingface.co",
        "access": [
          "api",
          "web"
        ],
        "limits": [
          "Небольшой ежемесячный кредит",
          "Часть моделей бесплатна",
          "Inference Providers: Together, Groq, Novita и другие"
        ],
        "limitShort": "кредит каждый месяц",
        "models": [
          "DeepSeek",
          "Kimi",
          "Qwen"
        ],
        "noCard": true,
        "noSignup": false,
        "generosity": 2,
        "caveat": "Бесплатные кредиты маленькие, а форматирование tool-call у разных провайдеров иногда ломается.",
        "steps": [
          "Зарегистрируйся на huggingface.co",
          "Создай токен с правом Inference",
          "Выбирай модели с провайдером, у которого есть free-лимит"
        ],
        "tags": [
          "Hugging Face",
          "open-source",
          "модели"
        ],
        "featured": false
      },
      {
        "id": "pollinations",
        "name": "Pollinations",
        "category": "api",
        "kicker": "API · без регистрации",
        "tagline": "ИИ-API, который вообще не просит аккаунт",
        "description": "Pollinations отдаёт текстовые и графические модели по простому GET-запросу — без ключей, регистрации и карты. Отличный вариант для скриптов, ботов и быстрых экспериментов.",
        "url": "https://pollinations.ai",
        "access": [
          "api"
        ],
        "limits": [
          "Без регистрации и ключей",
          "Текстовые модели GPT-OSS и другие",
          "Генерация изображений по URL"
        ],
        "limitShort": "без аккаунта",
        "models": [
          "GPT-OSS 20B",
          "Llama",
          "Flux"
        ],
        "noCard": true,
        "noSignup": true,
        "generosity": 2,
        "caveat": "Лимиты непубличные и общие для всех — при нагрузке запросы могут отклоняться. Для продакшена не подходит.",
        "steps": [
          "Открой pollinations.ai",
          "Отправь GET-запрос на text.pollinations.ai/{prompt}",
          "Используй в скрипте без ключей"
        ],
        "tags": [
          "без регистрации",
          "картинки",
          "скрипты"
        ],
        "featured": false
      },
      {
        "id": "llm7",
        "name": "LLM7.io",
        "category": "api",
        "kicker": "API · анонимный",
        "tagline": "Бесплатный ключ за 10 секунд",
        "description": "LLM7.io — небольшой шлюз к GPT-OSS, Llama 3.1 и GLM с бесплатным ключом и анонимным доступом. Небольшая, но живая опция, когда нужен ещё один резервный ключ.",
        "url": "https://llm7.io",
        "access": [
          "api"
        ],
        "limits": [
          "Бесплатный ключ",
          "Анонимный доступ",
          "Модели GPT-OSS, Llama, GLM"
        ],
        "limitShort": "бесплатный ключ",
        "models": [
          "GPT-OSS",
          "Llama 3.1",
          "GLM"
        ],
        "noCard": true,
        "noSignup": true,
        "generosity": 2,
        "caveat": "Небольшой проект: стабильность и приватность не гарантируются, лимиты непубличные.",
        "steps": [
          "Открой llm7.io",
          "Получи бесплатный ключ",
          "Используй OpenAI-совместимый эндпоинт"
        ],
        "tags": [
          "анонимно",
          "ключ",
          "резерв"
        ],
        "featured": false
      },
      {
        "id": "ovh",
        "name": "OVHcloud AI Endpoints",
        "category": "api",
        "kicker": "API · анонимный",
        "tagline": "Европейский API без регистрации",
        "description": "OVHcloud AI Endpoints позволяет дёргать модели анонимно — около 2 запросов в минуту на модель. Полезно как аварийный вариант, когда ключей под рукой нет.",
        "url": "https://endpoints.ai.cloud.ovh.net",
        "access": [
          "api"
        ],
        "limits": [
          "~2 запроса/мин без аккаунта",
          "Часть моделей открыта анонимно",
          "Регион: ЕС"
        ],
        "limitShort": "анонимно, 2 запроса/мин",
        "models": [
          "Llama",
          "Mistral",
          "Qwen"
        ],
        "noCard": true,
        "noSignup": true,
        "generosity": 1,
        "caveat": "Очень низкий лимит и нестабильная доступность моделей; для чего-то серьёзного нужен аккаунт.",
        "steps": [
          "Открой endpoints.ai.cloud.ovh.net",
          "Выбери модель",
          "Отправляй запросы без ключа"
        ],
        "tags": [
          "ЕС",
          "анонимно",
          "резерв"
        ],
        "featured": false
      }
    ]
  },
  "live": {
    "openrouter": {
      "ok": true,
      "count": 14,
      "models": [
        {
          "id": "particle-ai/particle-1:free",
          "name": "Particle AI: Particle-1",
          "provider": "particle-ai",
          "context": 1048576
        },
        {
          "id": "prime-intellect/intellect-4:free",
          "name": "Prime Intellect: INTELLECT-4",
          "provider": "prime-intellect",
          "context": 1048576
        },
        {
          "id": "z-ai/glm-5.3:free",
          "name": "Z.ai: GLM 5.3",
          "provider": "z-ai",
          "context": 1048576
        },
        {
          "id": "~z-ai/glm-latest:free",
          "name": "Z.ai: GLM Latest",
          "provider": "~z-ai",
          "context": 1048576
        },
        {
          "id": "nvidia/nemotron-3-ultra-550b-a55b:free",
          "name": "NVIDIA: Nemotron 3 Ultra",
          "provider": "nvidia",
          "context": 1000000
        },
        {
          "id": "nvidia/nemotron-3.5-lightning:free",
          "name": "NVIDIA: Nemotron 3.5 Lightning",
          "provider": "nvidia",
          "context": 1000000
        },
        {
          "id": "nvidia/nemotron-3.5-super-vl:free",
          "name": "NVIDIA: Nemotron 3.5 Super VL",
          "provider": "nvidia",
          "context": 1000000
        },
        {
          "id": "scaledown/toolcall:free",
          "name": "ScaleDown: Toolcall",
          "provider": "scaledown",
          "context": 1000000
        },
        {
          "id": "google/gemma-4-26b-a4b-it:free",
          "name": "Google: Gemma 4 26B A4B",
          "provider": "google",
          "context": 262144
        },
        {
          "id": "google/gemma-4-31b-it:free",
          "name": "Google: Gemma 4 31B",
          "provider": "google",
          "context": 262144
        },
        {
          "id": "liquid/lfm-3-1.7b:free",
          "name": "LiquidAI: LFM3-1.7B",
          "provider": "liquid",
          "context": 262144
        },
        {
          "id": "recursive/flint-v1.1:free",
          "name": "Recursive: Flint 1.1",
          "provider": "recursive",
          "context": 262144
        },
        {
          "id": "~recursive/flint-latest:free",
          "name": "Recursive: Flint Latest",
          "provider": "~recursive",
          "context": 262144
        },
        {
          "id": "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",
          "name": "NVIDIA: Nemotron 3 Nano Omni",
          "provider": "nvidia",
          "context": 256000
        }
      ],
      "source": "https://openrouter.ai/api/v1/models",
      "fetchedAt": "2026-12-31T13:49:18+00:00",
      "error": null
    },
    "opencodeZen": {
      "ok": true,
      "count": 10,
      "models": [
        {
          "id": "crux-alpha-free",
          "name": "Crux-Alpha Free",
          "context": 1048576,
          "tools": true,
          "open_weights": false
        },
        {
          "id": "hy4-flash-free",
          "name": "Hy4.1 flash Free",
          "context": 1048576,
          "tools": true,
          "open_weights": true
        },
        {
          "id": "muse-ember-1.1-free",
          "name": "Muse Ember 1.1 Free",
          "context": 1048576,
          "tools": true,
          "open_weights": false
        },
        {
          "id": "nemotron-3.5-super-vl-free",
          "name": "Nemotron 3.5 Super VL Free",
          "context": 1048576,
          "tools": true,
          "open_weights": true
        },
        {
          "id": "flint-v1.1-free",
          "name": "Flint 1.1 Free",
          "context": 262144,
          "tools": true,
          "open_weights": true
        },
        {
          "id": "iceman-free",
          "name": "Iceman Free",
          "context": 262144,
          "tools": true,
          "open_weights": false
        },
        {
          "id": "nemotron-3.5-lightning-free",
          "name": "Nemotron 3.5 Lightning Free",
          "context": 262144,
          "tools": true,
          "open_weights": true
        },
        {
          "id": "big-pickle",
          "name": "Big Pickle",
          "context": 200000,
          "tools": true,
          "open_weights": false
        },
        {
          "id": "deepseek-v4.1-flash-free",
          "name": "DeepSeek V4.1 Flash 1214 Free",
          "context": 200000,
          "tools": true,
          "open_weights": true
        },
        {
          "id": "mimo-v2.6-flash-free",
          "name": "MiMo-V2.6-Flash Free",
          "context": 200000,
          "tools": true,
          "open_weights": true
        }
      ],
      "source": "https://opencode.ai/zen/v1/models",
      "fetchedAt": "2026-12-31T13:49:18+00:00",
      "error": null
    }
  },
  "status": {
    "opencode": 200,
    "openrouter": 200,
    "antigravity": 200,
    "google-ai-studio": 200,
    "cerebras": 200,
    "antigravity-cli": 200,
    "kiro": 200,
    "github-copilot": 200,
    "cursor": 200,
    "qwen-code": 200,
    "cline": 200,
    "windsurf": 200,
    "deepseek": 202,
    "groq": 200,
    "chatgpt": 200,
    "copilot-ms": 200,
    "workbuddy": 200,
    "gemini-app": 200,
    "duckduckgo-ai": 200,
    "qwen-chat": 200,
    "claude-free": 403,
    "kilo-code": 200,
    "colab": 200,
    "kaggle": 200,
    "ollama": 200,
    "trae": 200,
    "cloudflare": 200,
    "nvidia-nim": 200,
    "huggingface": 200,
    "codespaces": 200,
    "lm-studio": 200,
    "le-chat": 403,
    "pollinations": 200,
    "llm7": 200,
    "sambanova": 200,
    "cohere": 200,
    "mistral": 200,
    "zai": 200,
    "gigachat": 200,
    "ovh": 200,
    "kimi": 200
  },
  "stats": {
    "services": 41,
    "categories": 6,
    "noCard": 41,
    "noSignup": 8,
    "featured": 9,
    "openrouterFree": 14,
    "zenFree": 10,
    "checkedOnline": 39,
    "checkedTotal": 41
  },
  "updates": {
    "generatedAt": "2026-12-31T13:49:35+00:00",
    "run": 18,
    "baseline": false,
    "stats": {
      "sourcesOk": 4,
      "sourcesTotal": 4,
      "candidatesTotal": 98,
      "candidatesNew": 4,
      "knownHits": 22,
      "seenTotal": 100,
      "orFree": 14,
      "zenFree": 10
    },
    "sources": [
      {
        "id": "freellm-apis",
        "title": "awesome-freellm-apis (freellm.net)",
        "url": "https://github.com/open-free-llm-api/awesome-freellm-apis",
        "ok": true,
        "entries": 0,
        "newCount": 0,
        "error": null
      },
      {
        "id": "awesome-free-models",
        "title": "awesome-free-models (12britz)",
        "url": "https://github.com/12britz/awesome-free-models",
        "ok": true,
        "entries": 118,
        "newCount": 0,
        "error": null
      },
      {
        "id": "mnfst-free-llm-apis",
        "title": "awesome-free-llm-apis (mnfst)",
        "url": "https://github.com/mnfst/awesome-free-llm-apis",
        "ok": true,
        "entries": 23,
        "newCount": 4,
        "error": null
      },
      {
        "id": "free-for-dev",
        "title": "free-for-dev (ripienaar)",
        "url": "https://github.com/ripienaar/free-for-dev",
        "ok": true,
        "entries": 24,
        "newCount": 0,
        "error": null
      }
    ],
    "newModels": [
      {
        "id": "crux-alpha-free",
        "name": "Crux-Alpha Free",
        "source": "OpenCode Zen",
        "context": 1048576
      }
    ],
    "removedModels": [],
    "newCandidates": [
      {
        "name": "deRouter",
        "url": "https://derouter.app/app/#/keys",
        "domain": "derouter.app",
        "desc": "Free messages with no key, no account and no card: 10 a day and 6 a minute per IP address, on the default model only, with answers up to 1,024 tokens. All visitors without a key share one daily budget, so the free messag",
        "source": "mnfst-free-llm-apis",
        "meta": {}
      },
      {
        "name": "dl.new",
        "url": "https://dl.new/keys",
        "domain": "dl.new",
        "desc": "Permanent free tier, no credit card: 10M DeepSeek V4.1 Flash tokens/week (95.5% caching applied) with a GitHub sign-in (account-age check, one free account per person). Flat-rate router for coding agents; the same key wo",
        "source": "mnfst-free-llm-apis",
        "meta": {}
      },
      {
        "name": "FLOPMesh",
        "url": "https://flopmesh.com/broker",
        "domain": "flopmesh.com",
        "desc": "Free tier served across calibrated GPUs on the FLOP decentralized network. No credit card, phone, or email required — mint a key directly via POST https://api.flopmesh.com/v1/free/keys (up to 3 keys/24h per IP). 30 RPM a",
        "source": "mnfst-free-llm-apis",
        "meta": {}
      },
      {
        "name": "InferDex",
        "url": "https://inferdex.dev/signup",
        "domain": "inferdex.dev",
        "desc": "Permanent free models with no credit card required (email verification only). 100M tokens/day and 1 concurrent request on free models (3 concurrent after $5 deposit). OpenAI, Anthropic, and Gemini compatible API. [^23]",
        "source": "mnfst-free-llm-apis",
        "meta": {}
      }
    ],
    "candidates": [
      {
        "name": "9Router",
        "url": "https://9router.com/",
        "domain": "9router.com",
        "desc": "Open-source gateway connecting 40+ providers with RTK token compression (2-4x reduction). One API key for all services. Free-tier routing to Kiro AI (~50 credits/mo: Claude 4.5 + GLM-5 + MiniMax), OpenCode Free (no auth), and Vertex AI ($30",
        "source": "awesome-free-models",
        "sources": [
          "awesome-free-models"
        ],
        "isNew": false,
        "meta": {}
      },
      {
        "name": "Agnes AI",
        "url": "https://platform.agnes-ai.com/",
        "domain": "platform.agnes-ai.com",
        "desc": "5 free models — Free tier with Agnes 1.5/2.0 Flash and image models. 256K context, 30 RPM. Registration only, no credit card.",
        "source": "awesome-free-models",
        "sources": [
          "awesome-free-models"
        ],
        "isNew": false,
        "meta": {}
      },
      {
        "name": "AI21 Labs",
        "url": "https://www.ai21.com/",
        "domain": "ai21.com",
        "desc": "$10 trial credits, valid for 7 days (not 3 months). Access to Jamba 1.5, Jamba 1.6, and other AI21 models. No credit card required to start.",
        "source": "awesome-free-models",
        "sources": [
          "awesome-free-models"
        ],
        "isNew": false,
        "meta": {}
      },
      {
        "name": "Aider",
        "url": "https://aider.chat/",
        "domain": "aider.chat",
        "desc": "AI pair programming in the terminal. Edits code in your local git repo. Supports GPT, Claude, and local models. GitHub",
        "source": "awesome-free-models",
        "sources": [
          "awesome-free-models"
        ],
        "isNew": false,
        "meta": {}
      },
      {
        "name": "AINative Studio",
        "url": "https://ainative.studio/free-llm-api",
        "domain": "ainative.studio",
        "desc": "Free tier ended (was 10M tokens/month). Now a $5/mo Hobbyist plan with a 3-day trial only. 84+ models (Llama, DeepSeek, Mistral, Qwen).",
        "source": "awesome-free-models",
        "sources": [
          "awesome-free-models"
        ],
        "isNew": false,
        "meta": {}
      },
      {
        "name": "Aion Labs",
        "url": "https://www.aionlabs.ai",
        "domain": "aionlabs.ai",
        "desc": "7 free models, registration only. Includes Aion 2.5. 128K context, 15 RPM. No credit card required.",
        "source": "awesome-free-models",
        "sources": [
          "awesome-free-models"
        ],
        "isNew": false,
        "meta": {}
      },
      {
        "name": "Alibaba DashScope",
        "url": "https://cn.aliyun.com/product/bailian",
        "domain": "cn.aliyun.com",
        "desc": "Rebranded: DashScope → Alibaba Cloud Model Studio (Bailian). Free tier for new users (100M+ free tokens) on Qwen models via OpenAI-compatible API. (dashscope.aliyun.com now redirects to Bailian.)",
        "source": "awesome-free-models",
        "sources": [
          "awesome-free-models"
        ],
        "isNew": false,
        "meta": {}
      },
      {
        "name": "Amazon Bedrock",
        "url": "https://aws.amazon.com/bedrock/",
        "domain": "aws.amazon.com",
        "desc": "$200 AWS credits for new customers. Access to Llama, Mistral, Claude, Titan, and other foundation models via API.",
        "source": "awesome-free-models",
        "sources": [
          "awesome-free-models"
        ],
        "isNew": false,
        "meta": {}
      },
      {
        "name": "Anakin.ai",
        "url": "https://anakin.ai/",
        "domain": "anakin.ai",
        "desc": "30 daily free credits for accessing multiple AI models. Web chat interface and API access. Supports GPT-4, Claude, and open-weight models.",
        "source": "awesome-free-models",
        "sources": [
          "awesome-free-models"
        ],
        "isNew": false,
        "meta": {}
      },
      {
        "name": "AnyAPI",
        "url": "https://anyapi.ai/",
        "domain": "anyapi.ai",
        "desc": "15 free models — 400+ models with OpenAI-compatible API. Free tier: 100K tokens/day, unlimited users. Includes free and basic models. No credit card required.",
        "source": "awesome-free-models",
        "sources": [
          "awesome-free-models"
        ],
        "isNew": false,
        "meta": {}
      },
      {
        "name": "AnythingLLM",
        "url": "https://anythingllm.com/",
        "domain": "anythingllm.com",
        "desc": "All-in-one desktop app for chatting with documents and models. Built-in RAG pipeline. GitHub",
        "source": "awesome-free-models",
        "sources": [
          "awesome-free-models"
        ],
        "isNew": false,
        "meta": {}
      },
      {
        "name": "Arize AX",
        "url": "https://arize.com/",
        "domain": "arize.com",
        "desc": "AI observability and evaluation platform that helps teams understand, evaluate, and continuously improve AI agents and applications. Free plan includes unlimited users and evals, 25k spans and 1GB ingestion per month, 15-day retention, and ",
        "source": "free-for-dev",
        "sources": [
          "free-for-dev"
        ],
        "isNew": false,
        "meta": {}
      },
      {
        "name": "AxForge",
        "url": "https://id.atom9.com/login?next=%2Foidc%2Fauthorize%3Fclient_id%3Da9-vSV2GG9TvCU4rqcjCgn4PYFy%26redirect_uri%3Dhttps%253A%252F%252Fconsole.axforge.ai%252Foidc%252Fcallback%26response_type%3Dcode%26scope%3Dopenid%2Bprofile%2Bemail%26state%3DBSiynd-p6sUocpc5MdjmPw%26nonce%3D9puPFKSSNxpEfGRdTzLfYg%26code_challenge%3DGNQ6MEIl9K_M_TcaHxPHbV8R27THjoWJyyXH5xKk6mI%26code_challenge_method%3DS256%26theme%3Ddark",
        "domain": "id.atom9.com",
        "desc": "Permanent free tier: 3M tokens every 30 days, shared across models, after a card check (nothing charged). Open models hosted in the EU (Stockholm, Sweden). OpenAI SDK-compatible. [^16]",
        "source": "mnfst-free-llm-apis",
        "sources": [
          "mnfst-free-llm-apis"
        ],
        "isNew": false,
        "meta": {}
      },
      {
        "name": "BazaarLink",
        "url": "https://bazaarlink.ai/",
        "domain": "bazaarlink.ai",
        "desc": "Free OpenAI-compatible API with auto:free routing to zero-cost models. No credit card, no trial expiry. 10 RPM, 130 req/day.",
        "source": "awesome-free-models",
        "sources": [
          "awesome-free-models"
        ],
        "isNew": false,
        "meta": {}
      },
      {
        "name": "Big-AGI",
        "url": "https://big-agi.com/",
        "domain": "big-agi.com",
        "desc": "Feature-rich AI chat with personas, multi-model support, voice, and code execution. GitHub",
        "source": "awesome-free-models",
        "sources": [
          "awesome-free-models"
        ],
        "isNew": false,
        "meta": {}
      },
      {
        "name": "Black Forest Labs",
        "url": "https://api.bfl.ai/",
        "domain": "api.bfl.ai",
        "desc": "2 free models — Free Flux 2 Dev and Flux Kontext Dev image generation via API. Rate-limited, no credit card required.",
        "source": "awesome-free-models",
        "sources": [
          "awesome-free-models"
        ],
        "isNew": false,
        "meta": {}
      }
    ],
    "providerChanges": [],
    "statusChanges": [],
    "history": [
      {
        "at": "2026-12-31T13:49:35+00:00",
        "type": "new_models",
        "text": "OpenCode Zen: новая бесплатная модель — Crux-Alpha Free"
      },
      {
        "at": "2026-12-31T13:49:35+00:00",
        "type": "new_service",
        "text": "Новый сервис во внешнем каталоге: InferDex — Permanent free models with no credit card required (email verification only). 100M tokens/day and 1 concurrent request on free models (3 concurrent after $5 deposit). OpenAI, Anthropic, and Gemini compatible API. [^23]"
      },
      {
        "at": "2026-12-31T13:49:35+00:00",
        "type": "new_service",
        "text": "Новый сервис во внешнем каталоге: FLOPMesh — Free tier served across calibrated GPUs on the FLOP decentralized network. No credit card, phone, or email required — mint a key directly via POST https://api.flopmesh.com/v1/free/keys (up to 3 keys/24h per IP). 30 RPM a"
      },
      {
        "at": "2026-12-31T13:49:35+00:00",
        "type": "new_service",
        "text": "Новый сервис во внешнем каталоге: dl.new — Permanent free tier, no credit card: 10M DeepSeek V4.1 Flash tokens/week (95.5% caching applied) with a GitHub sign-in (account-age check, one free account per person). Flat-rate router for coding agents; the same key wo"
      },
      {
        "at": "2026-12-31T13:49:35+00:00",
        "type": "new_service",
        "text": "Новый сервис во внешнем каталоге: deRouter — Free messages with no key, no account and no card: 10 a day and 6 a minute per IP address, on the default model only, with answers up to 1,024 tokens. All visitors without a key share one daily budget, so the free messag"
      },
      {
        "at": "2026-12-29T14:27:42+00:00",
        "type": "status_change",
        "text": "Kimi: сайт отвечал None → 200"
      },
      {
        "at": "2026-12-28T15:27:31+00:00",
        "type": "status_change",
        "text": "Kimi: сайт отвечал 200 → None"
      },
      {
        "at": "2026-12-24T13:08:36+00:00",
        "type": "removed_models",
        "text": "OpenCode Zen: пропала из бесплатных — subq-savant-1.4-free"
      },
      {
        "at": "2026-12-23T13:00:11+00:00",
        "type": "removed_models",
        "text": "OpenRouter :free: пропала из бесплатных — scaledown/toolcall-fast:free"
      },
      {
        "at": "2026-12-23T13:00:11+00:00",
        "type": "provider_change",
        "text": "OpenRouter: бесплатных моделей 26 → 27"
      },
      {
        "at": "2026-12-22T13:23:31+00:00",
        "type": "new_models",
        "text": "OpenRouter :free: новая бесплатная модель — Particle AI: Particle-1"
      },
      {
        "at": "2026-12-22T13:23:31+00:00",
        "type": "provider_change",
        "text": "NVIDIA NIM: бесплатных моделей 85 → 83"
      }
    ],
    "errors": []
  }
};
