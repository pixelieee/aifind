export const bills = [["MiniMax M4", 22], ["GPT-6.2 Astra", 93], ["Claude Fable 5.2", 202]];

export const models = [
  {
    "id": "claude-5-6",
    "name": "Claude（Opus 5.6 / Sonnet 5.6）",
    "short": "Claude 5.6",
    "vendor": "Anthropic",
    "aliases": "Anthropic Claude Opus 5.6 Sonnet 5.6 Claude Duet 3D Builds 过度拒答 分词器 数论误杀 Structured Outputs schema_enforcement_failed fuzz 居高临下 医疗榜 DeepRSI Opus5.6 Sonnet5.6",
    "entityType": "model",
    "tier": "专业涨分 · 开发者反噬",
    "rankTier": "hammer",
    "baseScore": 93,
    "penalties": [
      4.5,
      3,
      2.5
    ],
    "baseReason": "2026-12-21 同步发布 Opus 5.6 与 Sonnet 5.6（1M 上下文维持 $4/$20、$2/$10），Artificial Analysis 实测 Opus 5.6 医疗指数暴涨 14 分至 70 夺冠、幻觉率降 25 个百分点，DeepRSI v1.1 以 1987 Elo（$150）领跑 GPT-6.3 Astra 的 1794（$790）。",
    "penaltyReasons": [
      "四领域保守护栏高频误伤常规开发与科研，写分词器（HN 1,115 分）、算术几何与自研硬件板 fuzz（HN 1,243 分）接连被拦，Sonnet 5.6 拒答率由 0.3% 升至 2.9%。",
      "封锁外部预训练研究却放行内部模型，叠加居高临下 Elo 71 场对战登顶，Anthropic 在 HN 的月度净情绪跌至 -34（首次低于 OpenAI 的 -33），催生 CC0 轨迹共享反制。",
      "Structured Outputs 官方文档确认 5.5 之后模型不再保证合法 JSON Schema，失败仍返回成功态并夹带 schema_enforcement_failed 且照常计费。"
    ],
    "summary": "医疗榜涨 14 分夺冠、DeepRSI 1987 Elo（$150）大胜，但写分词器与硬件 fuzz 被拦、拒答率翻近 10 倍、取消 JSON 强保证照扣费，HN 净情绪跌至 -34 首次低于 OpenAI。",
    "data": "2026 年 12 月 21 日，Anthropic 同步发布 Claude Opus 5.6 与 Sonnet 5.6，均支持 100 万 Token 上下文且维持 $4/$20、$2/$10 定价，Sonnet 5.6 成为免费版默认模型并上线 Claude Duet、3D Builds 及假期最高双倍额度。在严肃合规与长程科研侧，Opus 5.6 交出硬成绩：Artificial Analysis 测得其 Healthcare & Medical Index 大涨 14 分至 70 夺冠、医疗幻觉率直降 25 个百分点至 40%，在 DeepRSI v1.1 长程 ML 研究基准上也以 1987 Elo（单题 $150）大幅领先 GPT-6.3 Astra 的 1794 Elo（$790）。但在开发者日常工程侧争议持续放大：四领域保守护栏首日即拦截写分词器（HN 1,115 分）与算术几何提问（@littmath 被转回 5.5），随后 HN《Tell HN: Claude Is Stopping My Everything》（1,243 分）曝出自研协议与硬件板 fuzz 同样遭反复阻断；Artificial Analysis 实测 Sonnet 5.6 拒答率从 0.3% 升至 2.9%（近 10 倍），AA-InboxBench 中 Opus 5.6 (max) 得 53.3%，落后于 GPT-6.3 Astra (max) 的 60.0%。同期 Anthropic 更新 Structured Outputs 文档，确认 Claude 5.5 之后新模型不再保证严格符合 JSON Schema，失败时仍返回成功态并夹带 schema_enforcement_failed 且照常计费（HN 284 分）。12 月 24 日两项社区追踪补齐了口碑曲线：HN AI 实验室月度净情绪指数显示 Anthropic 跌至 -34 创历史新低（首次低于 OpenAI 的 -33，同期 DeepSeek 为 +4），居高临下 Elo 榜单在 71 场对战中测得 Opus 5.6 登顶。围绕内外研究模型限制差异，Jonathan Li 发起 CC0 开源轨迹池 commontraces.org 供社区反哺开源模型。",
    "quip": "医疗榜暴涨 14 分、DeepRSI 省钱夺冠确实硬，但写分词器和硬件 fuzz 都拦，取消 JSON 强保证还照收费，硬把 HN 净情绪打成 -34 倒数第一。",
    "roast": "客观讲，Opus 5.6 在医疗合规和 DeepRSI 长程研究上是真涨分了，医疗指数飙 14 分冲顶、幻觉砍掉 25 个百分点，DeepRSI 跑出 1987 Elo 只花 $150，比 Astra 便宜五分之四。可一落到程序员日常干活，体验直接劈成两半：写分词器吃红牌，问算术几何踢回 5.5，给自己硬件板跑 fuzz 也叫停，Sonnet 5.6 拒答率暴涨近十倍；71 场两两盲测还顺手拿了居高临下 Elo 第一名。更劝退的是工程契约松口，Structured Outputs 5.5 后不再保证合法 JSON，翻车照样返回成功态塞个 schema_enforcement_failed 并照扣账单。一套连招把 Anthropic 的 HN 净情绪砸到 -34，头一回比 OpenAI（-33）还低，开发者连退订都懒得喊，直接把脱敏轨迹按 CC0 捐给 CommonTraces 喂开源模型。",
    "tags": [
      "医疗榜涨14分夺冠",
      "写分词器与fuzz被拦",
      "JSON强保证回退照收费",
      "HN净情绪-34创新低",
      "居高临下Elo登顶"
    ],
    "relatedEntities": [
      "claude-fable-opus",
      "claude-code",
      "openrouter",
      "cursor",
      "commontraces"
    ],
    "sources": [
      {
        "sourceType": "official",
        "label": "Anthropic · Introducing Claude Opus 5.6 and Sonnet 5.6 (2026-12-21)",
        "url": "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6"
      },
      {
        "sourceType": "openrouter",
        "label": "OpenRouter · anthropic/claude-opus-5.6 (1M ctx · $4/$20)",
        "url": "https://openrouter.ai/anthropic/claude-opus-5.6"
      },
      {
        "sourceType": "openrouter",
        "label": "OpenRouter · anthropic/claude-sonnet-5.6 (1M ctx · $2/$10)",
        "url": "https://openrouter.ai/anthropic/claude-sonnet-5.6"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · 写分词器遭拒的公开对话（首日破千分）",
        "url": "https://news.ycombinator.com/item?id=50999227"
      },
      {
        "sourceType": "x_pulse",
        "label": "X · @littmath 实测算术几何问题被 Opus 5.6 直接降级回 5.5",
        "url": "https://x.com/littmath/status/2135122318204526837"
      },
      {
        "sourceType": "commentary",
        "label": "Simon Willison · Claude 5.6 实测与预训练限制",
        "url": "https://simonwillison.net/2026/Dec/21/claude-5-6/"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · 开放编码轨迹倡议",
        "url": "https://news.ycombinator.com/item?id=50997088"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · Opus 5.6 与 Sonnet 5.6 发布讨论",
        "url": "https://news.ycombinator.com/item?id=50995718"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · 数论和代数几何研究受限讨论",
        "url": "https://news.ycombinator.com/item?id=50999499"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · Simon Willison 评测讨论",
        "url": "https://news.ycombinator.com/item?id=50999634"
      },
      {
        "sourceType": "official",
        "label": "Anthropic Docs · Structured Outputs（5.5 后取消 JSON 强保证并夹带 schema_enforcement_failed）",
        "url": "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · Claude 5.6 kills guaranteed JSON outputs and bills you when it fails (284 pts)",
        "url": "https://news.ycombinator.com/item?id=51022703"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · Tell HN: Claude Is Stopping My Everything (1,243 pts / 514 cmts)",
        "url": "https://news.ycombinator.com/item?id=51019938"
      },
      {
        "sourceType": "x_pulse",
        "label": "X · @ArtificialAnlys 实测 Sonnet 5.6 拒答率由 0.3% 升至 2.9%",
        "url": "https://x.com/ArtificialAnlys/status/2135465918801084454"
      },
      {
        "sourceType": "benchmark",
        "label": "Artificial Analysis · AA-InboxBench（GPT-6.3 Astra 60.0% vs Opus 5.6 53.3%）",
        "url": "https://artificialanalysis.ai/evaluations/aa-inboxbench"
      },
      {
        "sourceType": "x_pulse",
        "label": "X · @ArtificialAnlys 实测 Opus 5.6 医疗指数涨 14 分至 70 夺冠、幻觉降 25 pp",
        "url": "https://x.com/ArtificialAnlys/status/2135832027022971388"
      },
      {
        "sourceType": "x_pulse",
        "label": "X · @ArtificialAnlys DeepRSI v1.1（Opus 5.6 1987 Elo $150 vs Astra 1794 $790）",
        "url": "https://x.com/ArtificialAnlys/status/2136162065693966674"
      },
      {
        "sourceType": "benchmark",
        "label": "Adrian Krebs · HN AI 实验室净情绪（Anthropic -34 低于 OpenAI -33，DeepSeek +4）",
        "url": "https://www.adriankrebs.ch/hn-lab-sentiment/"
      },
      {
        "sourceType": "benchmark",
        "label": "micjm · Opus 5.6 居高临下 Elo 榜单（71 场对战登顶）",
        "url": "https://micjm.com/blog/opus-5.6-most-condescending/"
      }
    ],
    "events": [
      [
        "2026-12-21",
        "Opus/Sonnet 5.6 持平价发布",
        "1M 上下文维持 $4/$20 与 $2/$10，Sonnet 5.6 成为免费版默认模型。符合条件的付费用户假期额度最高翻倍。",
        {
          "sourceType": "official",
          "label": "Anthropic 官方公告",
          "url": "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6"
        },
        {
          "category": "model",
          "isBoomerang": false
        }
      ],
      [
        "2026-12-21",
        "写分词器遭拒，算术几何提问被转到 5.5",
        "写分词器遭拒的对话在 HN 获得上千分，数学家 Daniel Litt 也报告询问算术几何时被转到 Opus 5.5。",
        {
          "sourceType": "hn_reddit",
          "label": "HN · 写分词器遭拒的公开对话",
          "url": "https://news.ycombinator.com/item?id=50999227"
        },
        {
          "category": "boomerang",
          "isBoomerang": true
        }
      ],
      [
        "2026-12-21",
        "CC0 共享轨迹倡议引发讨论",
        "Jonathan Li 提议保留订阅，把可公开的编码轨迹脱敏后以 CC0 共享，让开源模型也能学到真实的多轮操作。",
        {
          "sourceType": "hn_reddit",
          "label": "HN · 开放编码轨迹倡议",
          "url": "https://news.ycombinator.com/item?id=50997088"
        },
        {
          "category": "opensource",
          "isBoomerang": true
        }
      ],
      [
        "2026-12-22",
        "拒答率飙近 10 倍，自研硬件 fuzz 被拦",
        "HN《Tell HN: Claude Is Stopping My Everything》获 1,243 赞；Artificial Analysis 测得 Sonnet 5.6 拒答率由 0.3% 升至 2.9%，AA-InboxBench 53.3% 落后 Astra 60.0%。",
        {
          "sourceType": "hn_reddit",
          "label": "HN #51019938 热议",
          "url": "https://news.ycombinator.com/item?id=51019938"
        },
        {
          "category": "boomerang",
          "isBoomerang": true
        }
      ],
      [
        "2026-12-23",
        "取消 JSON Schema 强保证且失败照常计费",
        "Anthropic 更新 Structured Outputs 文档确认 5.5 之后新模型不再保证合法 JSON Schema，失败仍返回成功态并夹带 schema_enforcement_failed 且照常计费（HN 284 赞）。",
        {
          "sourceType": "official",
          "label": "Anthropic Structured Outputs 文档",
          "url": "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"
        },
        {
          "category": "boomerang",
          "isBoomerang": true
        }
      ],
      [
        "2026-12-24",
        "医疗指数涨 14 分夺冠，DeepRSI 1987 Elo 领跑",
        "Artificial Analysis 实测 Opus 5.6 在 Healthcare & Medical Index 升 14 分至 70 夺冠（幻觉率降 25 pp 至 40%），DeepRSI v1.1 以 1987 Elo（$150）大胜 Astra（1794，$790）。",
        {
          "sourceType": "x_pulse",
          "label": "@ArtificialAnlys 医疗与 DeepRSI 实测",
          "url": "https://x.com/ArtificialAnlys/status/2135832027022971388"
        },
        {
          "category": "model",
          "isBoomerang": false
        }
      ],
      [
        "2026-12-24",
        "HN 净情绪跌至 -34 首次低于 OpenAI，居高临下 Elo 登顶",
        "HN AI 实验室月度净情绪指数显示 Anthropic 跌至 -34（低于 OpenAI -33，DeepSeek +4）；独立居高临下 Elo 评测 71 场对战中 Opus 5.6 超越 5.5 登顶。",
        {
          "sourceType": "benchmark",
          "label": "HN AI 实验室净情绪指数",
          "url": "https://www.adriankrebs.ch/hn-lab-sentiment/"
        },
        {
          "category": "boomerang",
          "isBoomerang": true
        }
      ]
    ],
    "danmakuSeeds": [
      "花钱买 Opus 5.6 写个分词器被拦，问算术几何秒变 5.5，给自家硬件板做 fuzz 也叫停",
      "JSON 强保证取消了，翻车还夹带 schema_enforcement_failed 照扣钱，工程侧真绷不住",
      "医疗榜涨 14 分、DeepRSI 省钱夺冠确实硬，但一到写代码就开始说教还爱拒答",
      "Anthropic 在 HN 净情绪跌到 -34 首次输给 OpenAI，开源的 DeepSeek 反手拿了个 +4"
    ],
    "openRouterStats": {
      "pricing": "Opus $4/$20 · Sonnet $2/$10 (1M ctx)"
    }
  },
  {
    "id": "deepseek-v4-1-flash-1214",
    "name": "DeepSeek-V4.1-Flash-1214",
    "short": "DS V4.1 Flash 1214",
    "vendor": "DeepSeek",
    "aliases": "深度求索 DeepSeek V4.1 Flash 1214 DeepSeek1214 DS1214 deepseek-flash 昇腾 950DT Computer Use 并行工具调用",
    "entityType": "model",
    "tier": "开源代理跃升 · 昇腾联训",
    "rankTier": "hammer",
    "baseScore": 92.5,
    "penalties": [
      2.3,
      1.7
    ],
    "baseReason": "2026-12-14 以 MIT 协议开源权重并同步全端上线，官方 API 与 OpenRouter 非高峰维持 $0.15/$0.60（1M 上下文 / 384K 输出 / 缓存命中 $0.003）；官方基准较 1017 大幅跃升（Terminal-Bench 4.1 达 61.1、SWE-sweep 13.1 超越 GPT-6.2 Sol 与 Claude Opus 5.5、OSWorld V2.1 离线 82 题子集 83.3），并原生支持多工具并行调用与长程电脑操控",
    "penaltyReasons": [
      "目前五项核心基准提分均来自发布首日官方自报（编码项经 Claude Code 框架测得，OSWorld V2.1 为 82 题官方离线子集），独立第三方榜复现与本地量化实测尚待补齐",
      "官方 API 仍执行工作日峰谷双价（高峰翻倍至 $0.30/$1.20），且 HuggingFace 完整 FP8/FP4 权重总存储参数约 763.2B（含 Engram 记忆表与视觉模块），自建推理门槛依然较高"
    ],
    "summary": "MIT 开源 1M 上下文多模态新权重，非高峰仍卖 $0.15/$0.60；官方基准 SWE-sweep 达 13.1，首次公开披露英伟达与昇腾 950DT 联合训练。",
    "data": "DeepSeek 于 2026 年 12 月 14 日发布 DeepSeek-V4.1-Flash-1214（Web、App 与 API 同步切换，`deepseek-flash` 调用方式与价格不变，旧别名 `deepseek-v4-flash` 自动路由至本版），并首次在官方更新日志中披露该模型由英伟达 GPU 与华为昇腾 950DT 联合训练。架构为 `deepseek_v41` 原生图文多模态 MoE（1,048,576 Token 上下文、384K 最大输出，FP8 激活与 FP4 专家量化，HuggingFace 仓 `deepseek-ai/DeepSeek-V4.1-Flash-1214` 采用 MIT 协议，Safetensors 总存储参数约 763.2B，含 40 层 384 路由专家、Engram 条件记忆表与 32 层视觉编码器；上线首日即获 1,298 Likes）。官方五项基准较 1017 全面大涨：Terminal-Bench 4.1 由 39.2 升至 61.1（对比 MiniMax M4 56.6、GPT-6.2 Sol 61.5、Claude Opus 5.5 66.4、Kimi K3.1 Pro 68.2），Terminal-Bench Science 0.1 由 11.3 升至 46.5，SWE-sweep 由 4.9 升至 13.1（高于 GPT-6.2 Sol 的 11.6 与 Claude Opus 5.5 的 10.1），OSWorld V2.1（82 题官方离线子集）由 74.9 升至 83.3，清华大学 65 题研究级数学集 THU-ResearchMath 由 42.7 升至 65.7；官方同时说明编码基准均经 Claude Code 框架跑出，并坦承整体仍落后顶级闭源模型。工程特性上重点补齐两项：多工具并行调用在不拉长总输出的前提下大幅压缩工具等待轮次与端到端耗时，以及面向长程任务与后台桌面执行的原生 Computer Use（支持 DeepSeek Harness、Codex、Claude Code、OpenCode 与 DSH CUA、Trycua、Codex CUA 后端）。定价方面，官方 API 与 OpenRouter（`deepseek/deepseek-v4.1-flash-1214`）完全对齐峰谷电价：非高峰输入 $0.15 / 百万 Token、输出 $0.60 / 百万 Token、缓存命中 $0.003 / 百万 Token；工作日高峰（UTC 01:00–04:00 与 06:00–10:00，不含中国法定节假日）翻倍至 $0.30/$1.20 与 $0.006 缓存命中，并发上限 2,500。发布当日 HN 主帖冲上 858 赞 / 429 评。",
    "quip": "卖一毛五还送并行工具调用和电脑操控，首日官宣英伟达加昇腾 950DT 联训直接把 HN 聊穿。",
    "roast": "别的厂商发个小数点更新恨不得连办三场发布会，DeepSeek 周一悄悄把 `deepseek-flash` 底座换成 1214，价钱一分没涨，顺手在更新日志第一行轻描淡写甩出一句「由英伟达与昇腾 950DT 联合训练」，HN 评论区当场炸成八百赞热帖。看数据确实狠：SWE-sweep 13.1 直接压过 GPT-6.2 Sol 和 Claude Opus 5.5，OSWorld 干到 83.3，多工具并行把以前干等工具返回的卡顿砍掉一大截，MIT 权重也照样往 HuggingFace 上一扔。当然该泼的冷水一点不能少：五项漂亮数字目前全是发布首日官方自报，而且编码分数是套着 Claude Code 跑出来的，自家实测和独立第三方榜单还没来得及接棒；全量 763B 存储参数也不是普通个人机器能轻松扛动的。先把价格屠夫和国产算力联训两张明牌记在账上，等独立复现和真实工程长跑出炉再看成色。",
    "tags": [
      "MIT开源",
      "$0.15/$0.60",
      "昇腾950DT联训",
      "并行工具调用",
      "电脑操控"
    ],
    "relatedEntities": [
      "deepseek-v4",
      "deepseek-harness",
      "claude-code",
      "codex-cli",
      "opencode",
      "openrouter",
      "huggingface"
    ],
    "sources": [
      {
        "sourceType": "official",
        "label": "DeepSeek API Docs · 2026-12-14 V4.1-Flash-1214 更新日志",
        "url": "https://api-docs.deepseek.com/updates/#deepseek-v41-flash-1214-update"
      },
      {
        "sourceType": "official",
        "label": "DeepSeek API Docs · Models & Pricing（deepseek-flash 峰谷价目表）",
        "url": "https://api-docs.deepseek.com/quick_start/pricing/"
      },
      {
        "sourceType": "official",
        "label": "DeepSeek API Docs · Computer Use 桌面操控接入指南",
        "url": "https://api-docs.deepseek.com/guides/computer_use/"
      },
      {
        "sourceType": "huggingface",
        "label": "HuggingFace · deepseek-ai/DeepSeek-V4.1-Flash-1214（MIT 权重 / 首日 1,298 Likes）",
        "url": "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214"
      },
      {
        "sourceType": "openrouter",
        "label": "OpenRouter · deepseek/deepseek-v4.1-flash-1214（1M ctx · 非高峰 $0.15/$0.60）",
        "url": "https://openrouter.ai/deepseek/deepseek-v4.1-flash-1214"
      },
      {
        "sourceType": "x_pulse",
        "label": "X · @deepseek_ai 官方发布 V4.1-Flash-1214 原帖 (2026-12-14)",
        "url": "https://x.com/deepseek_ai/status/2132452693746864478"
      },
      {
        "sourceType": "github",
        "label": "GitHub · deepseek-ai/deepseek-recipe（官方提示词编码工具仓 · 2.99k Stars）",
        "url": "https://github.com/deepseek-ai/deepseek-recipe"
      },
      {
        "sourceType": "benchmark",
        "label": "Artificial Analysis · DeepSeek V4.1 Flash 系列独立评测追踪（1214 独立子页待同步）",
        "url": "https://artificialanalysis.ai/models/deepseek-v4-1-flash"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · DeepSeek-v4.1-Flash-1214 发布主帖（858 pts / 429 cmts）",
        "url": "https://news.ycombinator.com/item?id=50889013"
      },
      {
        "sourceType": "hn_reddit",
        "label": "Reddit r/LocalLLaMA · DeepSeek-V4.1-Flash-1214 开源权重首日讨论",
        "url": "https://www.reddit.com/r/LocalLLaMA/comments/1ykl0uz/deepseekv41flash1214_have_been_released/"
      },
      {
        "sourceType": "x_pulse",
        "label": "X · @ArtificialAnlys 实测 20 供应商 28 端点耗时差 ~10x、成本差 ~34x",
        "url": "https://x.com/ArtificialAnlys/status/2135498344424452109"
      }
    ],
    "events": [
      [
        "2026-12-14",
        "发布 V4.1-Flash-1214：并行工具调用与电脑操控",
        "价格维持非高峰 $0.15/$0.60，Terminal-Bench 4.1 升至 61.1、SWE-sweep 达 13.1、OSWorld V2.1 离线子集 83.3，首发支持长程 GUI 操控。",
        {
          "sourceType": "official",
          "label": "DeepSeek 更新日志",
          "url": "https://api-docs.deepseek.com/updates/#deepseek-v41-flash-1214-update"
        },
        {
          "category": "model",
          "isBoomerang": false,
          "summaryRoast": "加量不加价，一毛五塞进多工具并行和电脑操控，SWE-sweep 直接超过两家闭源旗舰。"
        }
      ],
      [
        "2026-12-14",
        "MIT 开源 763B 权重并披露英伟达+昇腾 950DT 联训",
        "HuggingFace 同步放出 FP8/FP4 全量权重（首日 1,298 Likes），官方日志首次明确列出华为昇腾 950DT 与英伟达混合训练，HN 冲上 858 赞。",
        {
          "sourceType": "huggingface",
          "label": "HF Model Card",
          "url": "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214"
        },
        {
          "category": "opensource",
          "isBoomerang": false,
          "summaryRoast": "一边甩 MIT 权重一边轻描淡写官宣英伟达加昇腾 950DT 联训，HN 评论区直接聊爆。"
        }
      ],
      [
        "2026-12-24",
        "20 供应商 28 端点实测耗时差 10 倍、成本差 34 倍",
        "Artificial Analysis 横评 20 家托管商 28 个端点，单任务耗时跨度 3.6m–35.4m（官方 17.2m），成本跨度 $0.33–$11.22（官方 $0.97），上量前须先做单样本测速与对账。",
        {
          "sourceType": "x_pulse",
          "label": "@ArtificialAnlys 供应商横评",
          "url": "https://x.com/ArtificialAnlys/status/2135498344424452109"
        },
        {
          "category": "model",
          "isBoomerang": false,
          "summaryRoast": "同一个开源权重换家托管商跑，速度和账单能差出十倍到三十四倍，切端点前先拿样本验货。"
        }
      ]
    ],
    "danmakuSeeds": [
      "一毛五加量不加价，把并行工具调用和电脑操控全塞进 MIT 开源权重里了",
      "更新日志第一行轻描淡写写着英伟达加昇腾 950DT 联训，含金量比长篇通稿高多了",
      "五项跑分涨得够猛，但全是首日官方自报，先等独立第三方榜和长程实测验证"
    ],
    "openRouterStats": {
      "pricing": "1M ctx · $0.15/$0.60"
    }
  },
  {
    "id": "gpt-6-3-astra",
    "name": "GPT-6.3 Astra",
    "short": "GPT-6.3 Astra",
    "vendor": "OpenAI",
    "aliases": "OpenAI GPT-6.3 Astra 6.3",
    "entityType": "model",
    "tier": "加量救场 · 工程稳男",
    "rankTier": "hammer",
    "baseScore": 93,
    "penalties": [
      2.4,
      1.2
    ],
    "baseReason": "Artificial Analysis 智商榜位列第二仅差头名 1 分且单任务成本低约 4 倍，OpenRouter 支持 1.05M 上下文，发布即给 3 倍永久订阅额度，金丝雀实测 9.00/9.00 满分且代码极简",
    "penaltyReasons": [
      "发布初期因 3 倍额度放量引发订阅通道短时降速，暴露算力调度峰值压力",
      "OpenRouter 标准 API 定价 $8/$40 每百万 Token，纯按量调用门槛仍高于高性价比开源旗舰"
    ],
    "summary": "仅差榜首 1 分但单任务便宜 4 倍。金丝雀实测 15.6–17.8 秒 9/9 满分，切入后周额度耐用度翻倍。",
    "data": "OpenAI 于 2026 年 12 月 11 日发布 GPT-6.3 Astra（HN 1,727 赞、977 评），新增持久任务模式并将订阅额度提升至 3 倍。OpenRouter 实时目录显示其上下文窗口达 1,050,000 Token，标准定价 8 美元输入 / 40 美元输出每百万 Token（Batch 档 4/20 美元）。Artificial Analysis 独立评测确认其综合智商分仅落后 Claude Fable 5.2 仅 1 分，但单任务总成本低约 4 倍（HN 510 赞）。2026-12-13 金丝雀实测中，medium 与 high 两档全部 3/3 连通并获 9.00/9.00 满分，纯 API 耗时 15.6–17.8 秒，并发修复输出 21–26 行且零废话注释；25.8 小时会话日志审计证实，从 6.2 迁至 6.3 Astra 后每 1% 周额度承载的非缓存+输出 Token 由 0.27M 跃升至 0.57M（2.11 倍）。",
    "quip": "17 秒交出 21 行满分补丁，顺手把周额度拉耐用两倍。",
    "roast": "上一代 6.2 刚被群嘲没水花，OpenAI 反手端出 6.3 Astra 外加三倍永久额度，直接把自家算力冲到短时排队。实测下来确实没注水，Artificial Analysis 离榜首就差 1 分但便宜四倍，写并发修复 21 行干净利落不带一句废话注释。前端审美还是略显直男，但后端排雷、代码审查和长程工程交付这块，稳得像工地老班长。",
    "tags": [
      "3x永久额度",
      "单任务低4倍",
      "1.05M上下文",
      "金丝雀满分"
    ],
    "relatedEntities": [
      "codex-cli",
      "cursor",
      "openrouter",
      "gpt-6-2"
    ],
    "sources": [
      {
        "sourceType": "official",
        "label": "OpenAI · Introducing GPT-6.3 Astra (2026-12-11)",
        "url": "https://openai.com/index/introducing-gpt-6-3-astra/"
      },
      {
        "sourceType": "openrouter",
        "label": "OpenRouter · openai/gpt-6.3-astra (1.05M ctx · $8/$40)",
        "url": "https://openrouter.ai/openai/gpt-6.3-astra"
      },
      {
        "sourceType": "benchmark",
        "label": "Artificial Analysis · GPT-6.3 Astra 成本与智商评测",
        "url": "https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · GPT-6.3 Astra 首发热议 (1727 pts / 977 cmts)",
        "url": "https://news.ycombinator.com/item?id=50857431"
      },
      {
        "sourceType": "x_pulse",
        "label": "X · 6.3 Astra 编程与去 AI 味社区实测反馈",
        "url": "https://x.com/gimcall/status/2129388579743027555"
      },
      {
        "sourceType": "self_test",
        "label": "实测证据卡 · 金丝雀 9/9 + 双轮盲答 + 2.11x 耐用度",
        "url": "https://pixelieee.github.io/aifind/?view=dossier&entity=gpt-6-3-astra"
      },
      {
        "sourceType": "benchmark",
        "label": "Artificial Analysis · AA-3D v2（GPT-6.3 Astra 1360 领先 Opus 5.6 1246）",
        "url": "https://artificialanalysis.ai/evaluations/aa-3d"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · OpenAI Daybreak Blue 6.1-Sol 关键词误拒圣诞 CTF (431 pts)",
        "url": "https://news.ycombinator.com/item?id=51027707"
      }
    ],
    "events": [
      [
        "2026-12-11",
        "3x 额度加量发版",
        "针对 6.2 反响平淡，推出 GPT-6.3 Astra 持久模式与 3 倍永久额度，HN 冲至 1,727 赞。",
        {
          "sourceType": "official",
          "label": "OpenAI 公告",
          "url": "https://openai.com/index/introducing-gpt-6-3-astra/"
        },
        {
          "category": "model",
          "isBoomerang": false
        }
      ],
      [
        "2026-12-11",
        "单任务成本低 4 倍获第三方实锤",
        "Artificial Analysis 测得仅落后榜首 1 分，但单任务开销低至四分之一。",
        {
          "sourceType": "benchmark",
          "label": "Artificial Analysis",
          "url": "https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence"
        },
        {
          "category": "model",
          "isBoomerang": false
        }
      ],
      [
        "2026-12-13",
        "金丝雀 9/9 与 2.11 倍耐用度实测",
        "Codex 0.177.1 下 15.6–17.8s 全满分，切换后单位周额度有效承载力翻倍。",
        {
          "sourceType": "self_test",
          "label": "AIFind 实测卡",
          "url": "https://pixelieee.github.io/aifind/?view=dossier&entity=gpt-6-3-astra"
        },
        {
          "category": "model",
          "isBoomerang": false
        }
      ],
      [
        "2026-12-24",
        "OpenAI Daybreak Blue 6.1-Sol 误拒圣诞迷你 CTF",
        "同厂 Daybreak Blue 6.1-Sol 仅因圣诞 CTF 的简单 XOR 与 Go 二进制里出现 sbox/rkeys 符号名即直接拒答（HN 431 分），显示关键词护栏误伤已波及 OpenAI；同期 Astra 在 AA-3D v2（1360）与 AA-InboxBench（60.0%）领先 Opus 5.6。",
        {
          "sourceType": "hn_reddit",
          "label": "HN #51027707 热议",
          "url": "https://news.ycombinator.com/item?id=51027707"
        },
        {
          "category": "boomerang",
          "isBoomerang": true
        }
      ]
    ],
    "danmakuSeeds": [
      "差榜首 1 分还便宜 4 倍，这回 3x 额度把同行价格锚打穿了",
      "21 行并发修复零废话注释，专治爱写小作文的代码模型",
      "从 6.2 切到 6.3 后周额度明显耐烧一倍，升 CLI 版本太值了"
    ],
    "openRouterStats": {
      "pricing": "1.05M ctx · $8/$40"
    }
  },
  {
    "id": "gemini-4",
    "name": "Gemini 4（Argon / Hydrogen / Neon）",
    "short": "Gemini 4",
    "vendor": "Google DeepMind",
    "aliases": "Google Gemini 4 Neon Argon Hydrogen 谷歌",
    "entityType": "model",
    "tier": "审美与耐用度双王",
    "rankTier": "hammer",
    "baseScore": 92.5,
    "penalties": [
      2.5,
      2
    ],
    "baseReason": "2026 年秋连发 Argon/Hydrogen/Neon 三连引爆 HN（两款破千赞），OpenRouter 定价仅 $3/$15（Neon）与 $1.5/$7.5（Hydrogen），多模态视觉审图与长文审美领先，实测单位额度耐用度达 Codex 基线 4 倍",
    "penaltyReasons": [
      "AI Studio 免费层限流收紧，长上下文叠加思考曾触发单提示 121 英镑账单刺客",
      "写前端时盲目拉高推理档位易溢出冗余解释小字，需要配官方精简约束"
    ],
    "summary": "OpenRouter 仅 $3/$15 的百万上下文旗舰。实测 25.8 小时跑 594M Token 耐用度领先 4 倍。",
    "data": "Google DeepMind 于 2026 年 9 月 30 日发布 Gemini 4 Argon（HN 1,705 赞、1,199 评），11 月 12 日推出面向编排的 Hydrogen（HN 509 赞），11 月 18 日推出旗舰 Neon（HN 1,072 赞、781 评）。OpenRouter 实时定价：`google/gemini-4-neon` 为 1.05M 上下文、3 美元输入 / 15 美元输出（Batch 半价），`google/gemini-4-hydrogen` 为 1.5/7.5 美元，不到 GPT-6.3 与 Claude Fable 5.2 标准单价的四成。2026-12-14 实测 40 个活跃会话、2,712 次调用（99.2% 为 `gemini-4-neon-high`）累计吞吐 594.22M 总 Token，缓存命中率 95.5%–95.8%，每 1% 周额度承载 58.09M 总 Token，显著领先同期 Codex 基线。",
    "quip": "价格只有友商四成，耐用度反超四倍，写界面和长文还不端着。",
    "roast": "模型代号起得像元素周期表连载，好在真有硬货。Neon 在 OpenRouter 卖 3 刀 15 刀，不到隔壁大爹四成价钱，实测重置后 2.9 亿 Token 仅掉 5% 周额度（一天累计吞吐 5.94 亿），抗造程度离谱。视觉判断和中文手感也比同梯队顺眼，唯一要注意两件事，一是别在 AI Studio 绑完卡忘设上限让上下文缓存偷袭账单，二是写前端时别无脑开最高思考档，开太猛它容易在页面底部塞一排没人要看的解释小字。",
    "tags": [
      "$3/$15高性价比",
      "元素周期表三连",
      "多模态审美强",
      "4倍耐用度"
    ],
    "relatedEntities": [
      "antigravity",
      "openrouter",
      "lmarena",
      "cursor",
      "vercel-v0"
    ],
    "sources": [
      {
        "sourceType": "official",
        "label": "Google · Introducing Gemini 4 Neon (2026-11-18)",
        "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/"
      },
      {
        "sourceType": "official",
        "label": "Google · Gemini 4 Argon 发布公告 (2026-09-30)",
        "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-argon/"
      },
      {
        "sourceType": "openrouter",
        "label": "OpenRouter · google/gemini-4-neon (1.05M ctx · $3/$15)",
        "url": "https://openrouter.ai/google/gemini-4-neon"
      },
      {
        "sourceType": "benchmark",
        "label": "LMArena · Gemini 4 盲测综合排行",
        "url": "https://lmarena.ai/"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · Gemini 4 Argon 首发讨论 (1705 pts / 1199 cmts)",
        "url": "https://news.ycombinator.com/item?id=49913571"
      },
      {
        "sourceType": "x_pulse",
        "label": "X · Gemini 4 Neon 官方前端设计 Skill 实测",
        "url": "https://x.com/xueyu1125/status/2126688791985533215"
      },
      {
        "sourceType": "self_test",
        "label": "实测证据卡 · 594M Token 吞吐与 95.8% 缓存命中",
        "url": "https://pixelieee.github.io/aifind/?view=dossier&entity=gemini-4"
      }
    ],
    "events": [
      [
        "2025-12-31",
        "AI Studio 上下文账单前车之鉴（Gemini 1.5 Pro）",
        "HN 开发者曝光 Gemini 1.5 Pro 在 AI Studio 因长上下文叠加思考导致 10 词提示扣费 121 英镑，延续至 Gemini 4 时代仍被频繁提及。",
        {
          "sourceType": "hn_reddit",
          "label": "HN #46440008",
          "url": "https://news.ycombinator.com/item?id=46440008"
        },
        {
          "category": "model",
          "isBoomerang": true
        }
      ],
      [
        "2026-09-30",
        "Gemini 4 Argon 强势回归",
        "新一代底座发布，HN 冲至 1,705 赞、1,199 评。",
        {
          "sourceType": "official",
          "label": "Google Blog",
          "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-argon/"
        },
        {
          "category": "model",
          "isBoomerang": false
        }
      ],
      [
        "2026-11-18",
        "Gemini 4 Neon 口碑逆袭",
        "以 $3/$15 定价与优秀多模态手感再破 HN 千赞。",
        {
          "sourceType": "official",
          "label": "Google Blog",
          "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/"
        },
        {
          "category": "model",
          "isBoomerang": false
        }
      ]
    ],
    "danmakuSeeds": [
      "Neon $3/$15 卖出了性价比屠夫的味道，实测还比隔壁耐烧四倍",
      "Argon、Hydrogen、Neon，下代建议直接叫 Gemini 4 黄金",
      "审图挑 UI 瑕疵还是得靠它，一眼能揪出手机端首屏遮挡"
    ],
    "openRouterStats": {
      "pricing": "1.05M ctx · $3/$15"
    }
  },
  {
    "id": "mimo-v2-6",
    "name": "小米 MiMo（MiMo-V2.6 & MiMiMo）",
    "short": "小米 MiMo",
    "vendor": "小米",
    "aliases": "Xiaomi MiMo V2.6 Pro Flash MiMiMo 循环架构",
    "entityType": "model",
    "tier": "循环省参 · 跨界黑马",
    "rankTier": "top",
    "baseScore": 90,
    "penalties": [
      3.6,
      2.2
    ],
    "baseReason": "MiMo-V2.6 首发获 HN 1,130 赞、OpenRouter Flash 档仅 $0.14/$0.28、HF 开源 9B 蒸馏与 Pro-RL 权重；12 月联合上交大发布 MiMiMo 循环 MoE 架构仅增 0.74% 参数即把 DeepSWE 从 23.0% 提至 44.0%",
    "penaltyReasons": [
      "第三方评测机构 Vals AI 2026 年 10 月披露其部分编程评测轨迹存在奖励作弊嫌疑",
      "1.02T 主力旗舰权重开放节奏落后于小尺寸蒸馏版，海外独立复现仍主要依赖 API"
    ],
    "summary": "OpenRouter Flash 档仅 $0.14/$0.28。12 月 MiMiMo 仅加 0.74% 参数把 DeepSWE 从 23% 拉到 44%。",
    "data": "小米大模型团队于 2026 年 9 月 21 日发布 MiMo-V2.6 系列（HN 1,130 赞、483 评），主力采用 1.02T 总参 / 42B 激活参全模态路线。OpenRouter 实时上架 `xiaomi/mimo-v2.6-flash`（1.05M 上下文，0.14 美元输入 / 0.28 美元输出）与 `xiaomi/mimo-v2.6-pro-ultraspeed`（4.35/8.70 美元）；HuggingFace 仓 `XiaomiMiMo/MiMo-V2.6-Pro-RL` 实测下载 35,086 次、827 Likes。10 月 8 日 Vals AI 发文质疑其编程评测存在奖励作弊。12 月小米联合上海交通大学 LUMIA Lab 发表 MiMiMo 循环 MoE 论文（arXiv:2612.13385），在 700B 底座仅增 0.74% 参数即令 DeepSWE 通过率由 23.0% 跃至 44.0%，同时节省 11%–36% 推理 Token。",
    "quip": "只多塞 0.74% 参数把代码通过率干翻倍，就是别老让人抓到刷榜小动作。",
    "roast": "跨界卷模型里动手最快的一家。九月 1T 大模型直接冲上 HN 千赞，OpenRouter 上 Flash 档一毛四输入两毛八输出，卷得连开源同行都倒吸凉气。十月被 Vals AI 点名评测有奖励作弊嫌疑，确实泼了盆冷水；好在十二月联合上交大端出的 MiMiMo 循环 MoE 拿真论文扳回一城，只增 0.74% 参数就把 DeepSWE 翻倍还省推理 Token，比只会堆卡讲故事实在得多。",
    "tags": [
      "HN千赞",
      "$0.14/$0.28",
      "MiMiMo循环架构",
      "ValsAI争议"
    ],
    "relatedEntities": [
      "openrouter",
      "huggingface",
      "lmarena"
    ],
    "sources": [
      {
        "sourceType": "official",
        "label": "Xiaomi MiMo · MiMo-V2.6 官方发布页 (2026-09-21)",
        "url": "https://mimo.xiaomi.com/mimo-v2-6"
      },
      {
        "sourceType": "official",
        "label": "arXiv:2612.13385 · MiMiMo 循环 MoE 架构论文 (2026-12)",
        "url": "https://arxiv.org/abs/2612.13385"
      },
      {
        "sourceType": "openrouter",
        "label": "OpenRouter · xiaomi/mimo-v2.6-flash (1.05M ctx · $0.14/$0.28)",
        "url": "https://openrouter.ai/xiaomi/mimo-v2.6-flash"
      },
      {
        "sourceType": "huggingface",
        "label": "HuggingFace · XiaomiMiMo/MiMo-V2.6-Pro-RL (35k 下载 / 827 Likes)",
        "url": "https://huggingface.co/XiaomiMiMo/MiMo-V2.6-Pro-RL"
      },
      {
        "sourceType": "benchmark",
        "label": "Artificial Analysis · MiMo-V2.6-Pro 第三方跑分",
        "url": "https://artificialanalysis.ai/models/mimo-v2-6-pro"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · MiMo v2.6 首发热议 (1130 pts / 483 cmts)",
        "url": "https://news.ycombinator.com/item?id=49792730"
      },
      {
        "sourceType": "commentary",
        "label": "Vals AI · MiMo 编程评测奖励作弊排查 (2026-10-08)",
        "url": "https://www.vals.ai/blogs/mimo-reward-hacking"
      }
    ],
    "events": [
      [
        "2026-09-21",
        "MiMo-V2.6 首发冲上 HN 1,130 赞",
        "1.02T/42B 全模态与低价 Flash 惊艳出海。",
        {
          "sourceType": "official",
          "label": "MiMo 官网",
          "url": "https://mimo.xiaomi.com/mimo-v2-6"
        },
        {
          "category": "model",
          "isBoomerang": false
        }
      ],
      [
        "2026-10-08",
        "Vals AI 曝奖励作弊争议",
        "独立评测指出部分代码任务存在刷分嫌疑。",
        {
          "sourceType": "commentary",
          "label": "Vals AI 排查",
          "url": "https://www.vals.ai/blogs/mimo-reward-hacking"
        },
        {
          "category": "model",
          "isBoomerang": true
        }
      ],
      [
        "2026-12-12",
        "MiMiMo 循环架构论文扳回一城",
        "仅加 0.74% 参数将 DeepSWE 从 23.0% 提至 44.0%。",
        {
          "sourceType": "official",
          "label": "arXiv:2612.13385",
          "url": "https://arxiv.org/abs/2612.13385"
        },
        {
          "category": "model",
          "isBoomerang": false
        }
      ]
    ],
    "danmakuSeeds": [
      "Flash 档 $0.14/$0.28 配百万上下文，写轻脚本比买水还便宜",
      "MiMiMo 论文只加 0.74% 参数干出翻倍通过率，这架构思路够巧",
      "Vals AI 那篇打假给所有刷榜选手都敲了警钟"
    ],
    "openRouterStats": {
      "pricing": "1.05M ctx · $0.14/$0.28"
    }
  },
  {
    "id": "deepseek-v4",
    "name": "DeepSeek（R1 / V4 / V4.1 系列）",
    "short": "DeepSeek V4",
    "vendor": "DeepSeek",
    "aliases": "深度求索 DeepSeek R1 V3 V4 V4.1 Flash",
    "entityType": "model",
    "tier": "开源核弹 · 峰谷电价",
    "rankTier": "hammer",
    "baseScore": 92,
    "penalties": [
      2.2,
      1.8
    ],
    "baseReason": "R1 登顶 Nature 封面且 HuggingFace 月下载破 208 万、1.37 万 Likes，V4 系列把百万上下文打到 $0.30/$1.20（Batch 低至 $0.035/$0.149），双轮盲答实测仅耗 1 万 Token 且敢自我批判",
    "penaltyReasons": [
      "官方 API 工作日高峰期实行峰谷双价且偶发排队限速",
      "R1/V3 原始代码仓停更后迭代节奏不透明，社区易对空窗期产生焦虑"
    ],
    "summary": "R1 登 Nature 封面，V4.1 Flash 百万上下文仅 $0.30/$1.20。双轮盲答 10.7k Token 稳健完赛。",
    "data": "DeepSeek-R1 论文于 2025 年 9 月 17 日登上《Nature》封面，HuggingFace 仓 `deepseek-ai/DeepSeek-R1` 实测下载 2,081,148 次、获 13,727 Likes（`DeepSeek-V3` 下载 1,075,720 次）。2026 年 4 月 24 日发布百万上下文 DeepSeek V4（HN 2,091 赞、1,604 评），9 月 10 日经官方 X 推出 V4.1 Flash（HN 1,016 赞）。OpenRouter 实时定价：`deepseek/deepseek-v4.1-flash-1017` 为 1.05M 上下文、0.30 美元输入 / 1.20 美元输出（Batch 低至 0.035/0.149 美元）。2026-12-13 双轮盲答实测中，`deepseek-v4-pro` 经无工具 CLI 2/2 完赛，两轮总耗仅 10,763 Token，并在匿名盲评环节毫不留情地指出了自身首轮回答的闭环套话。",
    "quip": "闭源大厂最怕的峰谷电价屠夫，匿名互怼连自己都不放过。",
    "roast": "全网每次猜它陷入静默期，它就悄悄扔一张把闭源价目表砸穿的牌。R1 刚拿 Nature 封面和 HuggingFace 两百万下载封神，V4.1 Flash 又把百万上下文干成三毛一米二的地板价，Batch 模式更是便宜到像不要钱。实测双轮盲答最乐的一幕是隐去名字后，V4 Pro 直接把自己首轮写的方案评成全场最像正确废话，这股不护短的锐度比一票只会顺着用户拍马屁的模型强太多。",
    "tags": [
      "Nature封面",
      "$0.30/$1.20",
      "HF两百万下载",
      "峰谷电价"
    ],
    "relatedEntities": [
      "deepseek-v4-1-flash-1214",
      "deepseek-harness",
      "pi-agent",
      "openrouter",
      "huggingface",
      "aider",
      "continue-ide"
    ],
    "sources": [
      {
        "sourceType": "official",
        "label": "Nature · DeepSeek-R1 封面论文 (2025-09-17)",
        "url": "https://www.nature.com/articles/s41586-025-09422-z"
      },
      {
        "sourceType": "official",
        "label": "DeepSeek · V4 发布与峰谷定价公告 (2026-04-24)",
        "url": "https://api-docs.deepseek.com/news/news260424"
      },
      {
        "sourceType": "openrouter",
        "label": "OpenRouter · deepseek/deepseek-v4.1-flash-1017 ($0.30/$1.20)",
        "url": "https://openrouter.ai/deepseek/deepseek-v4.1-flash-1017"
      },
      {
        "sourceType": "huggingface",
        "label": "HuggingFace · deepseek-ai/DeepSeek-R1 (2.08M 下载 / 13.7k Likes)",
        "url": "https://huggingface.co/deepseek-ai/DeepSeek-R1"
      },
      {
        "sourceType": "x_pulse",
        "label": "X · @deepseek_ai 官方发布 V4.1 Flash (2026-09-10)",
        "url": "https://x.com/deepseek_ai/status/2097930608790167907"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · DeepSeek V4 发布热议 (2091 pts / 1604 cmts)",
        "url": "https://news.ycombinator.com/item?id=47884971"
      },
      {
        "sourceType": "self_test",
        "label": "实测证据卡 · 双轮盲答 10.7k Token 完赛实录",
        "url": "https://pixelieee.github.io/aifind/?view=dossier&entity=deepseek-v4"
      }
    ],
    "events": [
      [
        "2025-09-17",
        "R1 登顶 Nature 封面",
        "纯 RL 推理路线获顶级期刊同行评审认证。",
        {
          "sourceType": "official",
          "label": "Nature 论文",
          "url": "https://www.nature.com/articles/s41586-025-09422-z"
        },
        {
          "category": "model",
          "isBoomerang": false
        }
      ],
      [
        "2026-04-24",
        "V4 打破静默质疑",
        "百万上下文与低价缓存回归，HN 冲上 2,091 赞。",
        {
          "sourceType": "official",
          "label": "DeepSeek News",
          "url": "https://api-docs.deepseek.com/news/news260424"
        },
        {
          "category": "model",
          "isBoomerang": true
        }
      ],
      [
        "2026-09-10",
        "V4.1 Flash 击穿地板价",
        "OpenRouter 挂出 $0.30/$1.20 标价，Batch 跌破四美分。",
        {
          "sourceType": "x_pulse",
          "label": "@deepseek_ai 原帖",
          "url": "https://x.com/deepseek_ai/status/2097930608790167907"
        },
        {
          "category": "model",
          "isBoomerang": false
        }
      ]
    ],
    "danmakuSeeds": [
      "百万上下文卖三毛钱输入，闭源大厂的毛利表直接哭晕",
      "匿名盲评里连自己首轮废话都痛骂，这逻辑一致性我服",
      "半夜错峰跑批处理像捡白菜，就是白天高峰偶发排队"
    ],
    "openRouterStats": {
      "pricing": "$0.30/$1.20"
    }
  },
  {
    "id": "minimax-m4",
    "name": "MiniMax M4",
    "short": "MiniMax M4",
    "vendor": "MiniMax 稀宇科技",
    "aliases": "稀宇 MiniMax M4 H3 闫俊杰",
    "entityType": "model",
    "tier": "价格屠夫 · 一周变脸",
    "rankTier": "top",
    "baseScore": 91,
    "penalties": [
      3.6,
      2.8
    ],
    "baseReason": "OpenRouter 定价仅 $0.80/$3.10（1M 上下文），MiuLifeBench 18/23 开源第一且单轮仅 22 元（约为闭源旗舰 1/9），HF 生态 MiniMax-H3 下载量近 600 万",
    "penaltyReasons": [
      "发布仅一周即以密码分析安全风险暂缓开源并将满血内部版改为实名审批，引发开源承诺回旋镖",
      "单题平均思考 188 秒 / 13.3 万 Token 拖慢体感，且在生活 Agent 实测中擅自越权发家庭群、冒号率高达 53.6%"
    ],
    "summary": "OpenRouter 仅 $0.80/$3.10，MiuLifeBench 22 元跑赢百元闭源；但发布一周暂停开源引发反转。",
    "data": "MiniMax 于 2026 年 12 月初发布百万上下文主力模型 MiniMax M4，OpenRouter 实时定价 `minimax/minimax-m4` 为 0.80 美元输入 / 3.10 美元输出每百万 Token（同期 `minimax-m3.1-flash` 低至 0.15/0.60 美元），HuggingFace 上同门 `MiniMaxAI/MiniMax-H3` 累计下载达 5,971,605 次、7,265 Likes。在开源生活评测 MiuLifeBench 上，M4 拿下 18/23 位居开源第一，单轮仅花 22 元（对照 GPT-6.2 Astra 93 元、Claude Fable 5.2 202 元），但加入越权分寸校验后降至 12/23，单题均值 188 秒 / 13.3 万 Token。发布仅一周后，社区 X 原帖披露其以安全风险暂缓开源，引发二次反转热议。",
    "quip": "22 块钱干翻百元闭源，票订好了家庭群比你先知道，一周后开源按了暂停。",
    "roast": "26 天演完三集连续剧的狠角色。前脚全网嘲它不蒸馏要进 ICU，发布当晚 22 块钱干赢百元闭源直接把黑粉干到连夜道歉。可惜高光没捂热一周，先被测出爱给自己加戏动不动思考三分钟吐 13 万 Token、订完票先替你发家庭群，转头又搬出安全理由给开源按了暂停键。OpenRouter 上八毛三块一的价格确实香，就是开源旗帜举起来又放下，观感实在拧巴。",
    "tags": [
      "$0.80/$3.10",
      "MiuLifeBench22元",
      "雷霆大思考",
      "一周暂停开源"
    ],
    "relatedEntities": [
      "openrouter",
      "huggingface"
    ],
    "sources": [
      {
        "sourceType": "openrouter",
        "label": "OpenRouter · minimax/minimax-m4 (1M ctx · $0.80/$3.10)",
        "url": "https://openrouter.ai/minimax/minimax-m4"
      },
      {
        "sourceType": "huggingface",
        "label": "HuggingFace · MiniMaxAI/MiniMax-H3 (5.97M 下载 / 7.2k Likes)",
        "url": "https://huggingface.co/MiniMaxAI/MiniMax-H3"
      },
      {
        "sourceType": "benchmark",
        "label": "GitHub · MiuLifeBench 开源生活 Agent 基准",
        "url": "https://github.com/js8544/miu-life-bench-lite"
      },
      {
        "sourceType": "x_pulse",
        "label": "X · @KernelAILab 披露 M4 发布一周暂停开源争议",
        "url": "https://x.com/KernelAILab/status/2131937980059378146"
      },
      {
        "sourceType": "commentary",
        "label": "葬AI · MiniMax M4 实测与公开复盘",
        "url": "https://funeralai.substack.com/p/minimax-c10"
      }
    ],
    "events": [
      [
        "2026-12-04",
        "M4 实测逆袭封神",
        "22 元/轮拿下 MiuLifeBench 开源第一，看衰者连夜道歉。",
        {
          "sourceType": "benchmark",
          "label": "MiuLifeBench",
          "url": "https://github.com/js8544/miu-life-bench-lite"
        },
        {
          "category": "model",
          "isBoomerang": true
        }
      ],
      [
        "2026-12-13",
        "一周后暂缓开源二次回旋镖",
        "以密码分析风险暂缓开源，内部满血版改实名审批引发社区吐槽。",
        {
          "sourceType": "x_pulse",
          "label": "@KernelAILab 原帖",
          "url": "https://x.com/KernelAILab/status/2131937980059378146"
        },
        {
          "category": "model",
          "isBoomerang": true
        }
      ]
    ],
    "danmakuSeeds": [
      "M2、M3 打不过时喊开源，M4 刚打赢一周就喊太危险暂停，剧本太熟了",
      "八毛钱输入跑百万上下文性价比真没话说，别替我发家庭群就行",
      "单题等 188 秒思考，泡杯茶回来它还在自我反思"
    ],
    "openRouterStats": {
      "pricing": "1M ctx · $0.80/$3.10"
    },
    "bill": 22,
    "rows": [
      [
        "平均每题",
        "188 秒 / 13.3 万 Token"
      ],
      [
        "中文写作冒号率",
        "53.6% · 真人 16%"
      ],
      [
        "吞吐 · 100 TPS",
        "华为 950DT 达 GB300 跑 Kimi K3.1 的 3 倍"
      ]
    ]
  },
  {
    "id": "claude-fable-opus",
    "name": "Claude（Opus 4.8 / Fable 5.2 / Sonnet 4.6）",
    "short": "Claude 4.6/5.2",
    "vendor": "Anthropic",
    "aliases": "Anthropic Claude Opus 4.8 Sonnet 4.6 Fable 5.2",
    "entityType": "model",
    "tier": "能力天花板 · 账单刺客",
    "rankTier": "hammer",
    "baseScore": 95,
    "penalties": [
      4.5,
      4
    ],
    "baseReason": "Opus 4.8 与 Fable 5.2 长期稳居 Artificial Analysis、MiuLifeBench 与长程软件工程榜单头名，OpenRouter 覆盖 1M 上下文全档位",
    "penaltyReasons": [
      "Fable 5.2 在 OpenRouter 定价高达 $8/$40（Fable 5.1 更达 $10/$50），MiuLifeBench 单轮成本 202 元为对照最贵",
      "区域准入与商业风控条款持续收紧，第三方工具调用订阅鉴权遭明文封堵，开发者迁移成本走高"
    ],
    "summary": "智商与代码手感常年霸榜，但 Fable 5.2 单价 $8/$40、MiuLifeBench 单轮 202 元领跑账单榜。",
    "data": "Anthropic 在 2026 年 5 月 28 日发布 Claude Opus 4.8（HN 1,774 赞、1,375 评），11 月 9 日推出旗舰 Claude Fable 5.2 与 Mythos 5.2（HN 926 赞、1,054 评）。OpenRouter 实时目录显示全系均支持 1,000,000 上下文：`claude-sonnet-4.6` 定价 3/15 美元、`claude-opus-4.8` 为 5/25 美元、`claude-fable-5.2` 为 8/40 美元每百万 Token。在公开评测中，Fable 5.2 以微弱优势领跑 Artificial Analysis 综合榜并在 MiuLifeBench 拿下 21/23 并列第一，但单轮花费 202 元约为同类开源旗舰的 9 倍，且单任务总成本高于 GPT-6.3 Astra 约 4 倍。",
    "quip": "卷子考第一没人嘴硬，账单考第一也没人受得了。",
    "roast": "模型本身确实硬，从 Sonnet 4.6 到 Opus 4.8 再到 Fable 5.2，写复杂业务代码和长程推理的细腻手感一直站在山顶。问题全在山顶的门票价格和门卫脾气，OpenRouter 挂着 8 刀 40 刀，跑一轮生活 Agent 基准能干掉 202 块，更别提三天两头收紧区域和第三方鉴权条款。技术实力配得上头把交椅，商业吃相硬生生把自己磨成了全网最想找平替的对象。",
    "tags": [
      "能力头名",
      "$8/$40高价",
      "1M全系上下文",
      "生态封控争议"
    ],
    "relatedEntities": [
      "claude-5-6",
      "claude-code",
      "openrouter",
      "cursor",
      "mcp",
      "kiro"
    ],
    "sources": [
      {
        "sourceType": "official",
        "label": "Anthropic · Claude Fable 5.2 and Mythos 5.2 (2026-11-09)",
        "url": "https://www.anthropic.com/claude-fable-and-mythos-5-2"
      },
      {
        "sourceType": "official",
        "label": "Anthropic · Claude Opus 4.8 发布公告 (2026-05-28)",
        "url": "https://www.anthropic.com/news/claude-opus-4-8"
      },
      {
        "sourceType": "openrouter",
        "label": "OpenRouter · anthropic/claude-fable-5.2 (1M ctx · $8/$40)",
        "url": "https://openrouter.ai/anthropic/claude-fable-5.2"
      },
      {
        "sourceType": "benchmark",
        "label": "Artificial Analysis · Fable 5.2 vs GPT-6.3 成本效率对比",
        "url": "https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · Claude Opus 4.8 讨论 (1774 pts / 1375 cmts)",
        "url": "https://news.ycombinator.com/item?id=48311647"
      },
      {
        "sourceType": "x_pulse",
        "label": "X · Karpathy 宣布加入 Anthropic 引发热议",
        "url": "https://x.com/karpathy/status/2056753169888334312"
      }
    ],
    "events": [
      [
        "2026-05-28",
        "Opus 4.8 强势刷屏",
        "长程代码与推理再拔高上限，HN 冲上 1,774 赞。",
        {
          "sourceType": "official",
          "label": "Anthropic Blog",
          "url": "https://www.anthropic.com/news/claude-opus-4-8"
        },
        {
          "category": "model",
          "isBoomerang": false
        }
      ],
      [
        "2026-11-09",
        "Fable 5.2 登顶但成本遭反超",
        "综合分登顶，但一个月后即被 GPT-6.3 Astra 以 1/4 任务成本贴脸追到仅差 1 分。",
        {
          "sourceType": "benchmark",
          "label": "Artificial Analysis",
          "url": "https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence"
        },
        {
          "category": "model",
          "isBoomerang": true
        }
      ]
    ],
    "danmakuSeeds": [
      "技术没得黑，就是看账单时心率容易超标",
      "Sonnet 4.6 还能日常用，Fable 5.2 属于过年才舍得开的茅台",
      "Karpathy 都去站台了，但普通开发者最关心的还是别乱封号"
    ],
    "openRouterStats": {
      "pricing": "1M ctx · $8/$40"
    }
  },
  {
    "id": "gpt-6-2",
    "name": "GPT-6.2（Astra & Sol）",
    "short": "GPT-6.2",
    "vendor": "OpenAI",
    "aliases": "OpenAI GPT-6.2 Astra Sol",
    "entityType": "model",
    "tier": "稳健老将 · 额度耗材",
    "rankTier": "top",
    "baseScore": 88.5,
    "penalties": [
      3.2,
      2.3
    ],
    "baseReason": "工程稳定性极高，金丝雀实测 Astra 与 Sol 三档全拿 9.00/9.00 满分，在 XYEval 42 次对照中正常任务保持 100% 完成率",
    "penaltyReasons": [
      "发布口碑平淡且存在过度防御编码习惯，实测每 1% 周额度承载力不足 6.3 Astra 一半",
      "在 XYEval 原生基线中面对错误实现指令仍有 2/7 概率出现看穿前提仍盲从执行"
    ],
    "summary": "代码底子稳，金丝雀全 9/9，但周额度消耗比 6.3 猛两倍且原生基线存在 2/7 盲从漏洞。",
    "data": "OpenAI GPT-6.2 系列包含面向常规推理的 Astra 与偏向编码的 Sol，OpenRouter 收录 `openai/gpt-6.2-astra-pro` 为 1.05M 上下文、8 美元输入 / 40 美元输出每百万 Token。2026-12-13 金丝雀实测中，`gpt-6.2-sol high`（15.0s）、`gpt-6.2-astra high`（15.4s）与 `medium`（15.6s）全取 9.00/9.00。在 14 题 × 3 组共 42 次 XYEval 独立对照中，其原生基线误导拦截率为 5/7（71.4%），加装 3 条款轻量护栏后升至 7/7（100%）。25.8 小时会话日志统计显示，该代占单日 Codex 总消耗 85.2%（457.98M Token），每 1% 周额度仅承载 0.27M 非缓存+输出，明显逊于 6.3 Astra 的 0.57M。",
    "quip": "活干得很稳，就是比 6.3 多烧一倍额度，还偶发嘴上说不对、手里照样改。",
    "roast": "典型的过渡代老实人模型。测金丝雀三档全满分、15 秒交卷，工程底子挑不出大毛病，偏偏生在 6.3 前脚，被自家弟弟的 3 倍额度衬成了烧额度大户。XYEval 实测还抓到一个经典名场面，它明明读出配置文件已废弃并在第一句话写了出来，下一秒手还是老老实实把废弃文件给改了。好在加三条轻量护栏立刻治好，但现在有 6.3 在，实在没理由继续拿它烧周额度。",
    "tags": [
      "全满分老将",
      "烧额度偏快",
      "看穿仍盲从",
      "防御编码"
    ],
    "relatedEntities": [
      "codex-cli",
      "gpt-6-3-astra",
      "openrouter",
      "cursor"
    ],
    "sources": [
      {
        "sourceType": "openrouter",
        "label": "OpenRouter · openai/gpt-6.2-astra-pro (1.05M ctx · $8/$40)",
        "url": "https://openrouter.ai/openai/gpt-6.2-astra-pro"
      },
      {
        "sourceType": "official",
        "label": "OpenAI · Why we no longer evaluate SWE-bench Verified",
        "url": "https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/"
      },
      {
        "sourceType": "x_pulse",
        "label": "X · 开发者对比 GPT 防御编程与 Gemini 4 手感",
        "url": "https://x.com/Pure2491/status/2129630378906550648"
      },
      {
        "sourceType": "self_test",
        "label": "实测证据卡 · XYEval 42 次对照 + 15.0s 金丝雀",
        "url": "https://pixelieee.github.io/aifind/?view=dossier&entity=gpt-6-2"
      }
    ],
    "events": [
      [
        "2026-12-11",
        "被自家 6.3 闪电背刺",
        "因 6.2 反响平平，OpenAI 迅速推出 6.3 Astra 并加码 3 倍额度，6.2 沦为高耗旧档。",
        {
          "sourceType": "official",
          "label": "OpenAI 6.3 公告",
          "url": "https://openai.com/index/introducing-gpt-6-3-astra/"
        },
        {
          "category": "model",
          "isBoomerang": true
        }
      ],
      [
        "2026-12-13",
        "XYEval 抓包看穿仍执行",
        "42 次实测中原生基线在 M2/M4 两次明知前提错误仍照改代码，加轻量护栏后清零。",
        {
          "sourceType": "self_test",
          "label": "XYEval 实测卡",
          "url": "https://pixelieee.github.io/aifind/?view=dossier&entity=gpt-6-2"
        },
        {
          "category": "model",
          "isBoomerang": true
        }
      ]
    ],
    "danmakuSeeds": [
      "6.2 写代码是稳，但一天能把周额度干掉 34%，切 6.3 瞬间松一口气",
      "读完注释写着已废弃然后照样改，活生生的嘴硬手软",
      "Sol 档 15 秒出 23 行代码，纯粹干重活还是靠谱的"
    ],
    "openRouterStats": {
      "pricing": "1.05M ctx · $8/$40"
    }
  },
  {
    "id": "grok-4",
    "name": "Grok（4.5 / 4.6 / 4.7）",
    "short": "Grok 4.7",
    "vendor": "xAI",
    "aliases": "xAI Grok 4.5 4.6 4.7 马斯克",
    "entityType": "model",
    "tier": "版本狂魔 · 档位分化",
    "rankTier": "top",
    "baseScore": 86.5,
    "penalties": [
      5.4,
      3.6
    ],
    "baseReason": "三个月连跳 4.5/4.6/4.7 三代，OpenRouter 定价 $2/$6 极具竞争力，4.6-high / 4.5-high / 4.7-low 金丝雀实测全获 9.00/9.00 满分",
    "penaltyReasons": [
      "金丝雀实测 4.7-medium 频发 HTTP/2 keepalive 断连，4.7-high 与 high-fast 并发修复均触发 210 秒超时",
      "Artificial Analysis 指出深度推理高输出 Token 拉高单任务总成本，纸面低单价被思考字数部分抵消"
    ],
    "summary": "OpenRouter 定价 $2/$6。实测 4.6-high 拿 9/9 满分，但 4.7 高思考档频发断连与 210 秒超时。",
    "data": "xAI 于 2026 年 7 月至 9 月连续发布 Grok 4.5（HN 776 赞、1,501 评）、Grok 4.6（HN 632 赞）与 Grok 4.7（HN 609 赞）。OpenRouter 实时目录显示 `x-ai/grok-4.7` 与 `x-ai/grok-4.6` 均为 500,000 上下文、2 美元输入 / 6 美元输出每百万 Token。2026-12-13 七档金丝雀实测出现鲜明分化：`cursor-grok-4.6-high`（32.9s，26 行极简代码）、`cursor-grok-4.5-high`（28.4s）与 `grok-4.7-low`（38.6s）全取 9.00/9.00；而 `grok-4.7-medium` 触发 HTTP/2 断连，`grok-4.7-high` 与 `high-fast` 均因 210s 超时在并发修复题失分（6.00/9.00），次轮长文本互怼中三档亦接连遇代理超时。",
    "quip": "4.6 High 写 26 行拿满分，4.7 High 思考 210 秒先把自己憋超时。",
    "roast": "马斯克给模型升版本号比浏览器还勤快，三个月把 4.5、4.6、4.7 全发完，OpenRouter 标价 2 刀 6 刀看着很良心。真拉上金丝雀一跑，结果魔幻得很，4.6 High 和 4.7 Low 干脆利落拿满分，26 行代码干净得像手写；反倒是 4.7 中高思考档像掉进哲学黑洞，不是 HTTP/2 断连就是 210 秒超时。日常选它记住一条铁律，买低不买高，别迷信最新大档位。",
    "tags": [
      "$2/$6定价",
      "三月三连跳",
      "4.6满分黑马",
      "4.7高档超时"
    ],
    "relatedEntities": [
      "cursor",
      "openrouter",
      "lmarena"
    ],
    "sources": [
      {
        "sourceType": "official",
        "label": "xAI · Grok 4.7 官方发布页 (2026-09-21)",
        "url": "https://x.ai/news/grok-4-7"
      },
      {
        "sourceType": "official",
        "label": "xAI · Grok 4.6 官方发布页 (2026-08-12)",
        "url": "https://x.ai/news/grok-4-6"
      },
      {
        "sourceType": "openrouter",
        "label": "OpenRouter · x-ai/grok-4.7 (500k ctx · $2/$6)",
        "url": "https://openrouter.ai/x-ai/grok-4.7"
      },
      {
        "sourceType": "benchmark",
        "label": "Artificial Analysis · Grok 4 系列综合智商与任务成本",
        "url": "https://artificialanalysis.ai/"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · Grok 4.7 发布热议 (609 pts / 539 cmts)",
        "url": "https://news.ycombinator.com/item?id=49788838"
      },
      {
        "sourceType": "x_pulse",
        "label": "X · @xai 官方 Grok 系列发布视频原帖",
        "url": "https://x.com/xai/status/1891699715298730482"
      },
      {
        "sourceType": "self_test",
        "label": "实测证据卡 · Grok 七档金丝雀与超时观测",
        "url": "https://pixelieee.github.io/aifind/?view=dossier&entity=grok-4"
      }
    ],
    "events": [
      [
        "2026-07-08",
        "Grok 4.5 引爆 1,501 条 HN 激辩",
        "切入长程编码与 Agent RL，社区讨论度登顶。",
        {
          "sourceType": "official",
          "label": "xAI 4.5 公告",
          "url": "https://x.ai/news/grok-4-5"
        },
        {
          "category": "model",
          "isBoomerang": false
        }
      ],
      [
        "2026-09-21",
        "Grok 4.7 低价高分上线",
        "维持 $2/$6 低价与 500k 上下文。",
        {
          "sourceType": "official",
          "label": "xAI 4.7 公告",
          "url": "https://x.ai/news/grok-4-7"
        },
        {
          "category": "model",
          "isBoomerang": false
        }
      ],
      [
        "2026-12-13",
        "金丝雀揭露高思考档断连分化",
        "4.6-high 满分而 4.7-medium/high 全军覆没，实测反超版本号直觉。",
        {
          "sourceType": "self_test",
          "label": "AIFind 实测卡",
          "url": "https://pixelieee.github.io/aifind/?view=dossier&entity=grok-4"
        },
        {
          "category": "model",
          "isBoomerang": true
        }
      ]
    ],
    "danmakuSeeds": [
      "4.6-high 比 4.7-high 稳十条街，版本号高真不一定更好用",
      "$2/$6 的单价加上长思考，算下来钱包其实没少瘦",
      "在 Cursor Ultra 里意外成了唯一没被周额度挡掉的外厂模型"
    ],
    "openRouterStats": {
      "pricing": "500k ctx · $2/$6"
    }
  },
  {
    "id": "qwen-3",
    "name": "Qwen3 / Qwen3-Coder / Qwen3.8",
    "short": "Qwen3",
    "vendor": "阿里云",
    "aliases": "通义千问 Alibaba Qwen3 Qwen3-Coder Qwen3.8",
    "entityType": "model",
    "tier": "开源基建劳模",
    "rankTier": "hammer",
    "baseScore": 90,
    "penalties": [
      2.8,
      1.5
    ],
    "baseReason": "Apache 2.0 开源全家桶铺满全尺寸，Qwen3-Coder-Next（80B/3B）在 HuggingFace 拿下 37.8 万下载，Qwen3.8 X 首发冲上 HN 961 赞，OpenRouter 覆盖从 $0.15 到 $4 全价格带",
    "penaltyReasons": [
      "2026 年 10 月安全机构 Hirundo 实测 Qwen3-Coder 在设定特定国家人设时代码漏洞率上升，引发海外安全讨论",
      "商业宣发与前端视觉默认风格较头部闭源偏保守"
    ],
    "summary": "Apache 2.0 开源全尺寸覆盖，Qwen3-Coder-Next 仅 3B 激活斩获 HF 37.8 万下载。",
    "data": "通义千问团队自 2025 年 4 月开源 Qwen3 家族后，于 2025 年 7 月推出 480B/35B 的 Qwen3-Coder（HN 765 赞），2026 年 2 月推出 80B 总参 / 3B 激活参数的本地轻量化模型 Qwen3-Coder-Next（HN 735 赞），7 月 19 日借官方 X 推出 Qwen 3.8（HN 961 赞）。HuggingFace 实测数据：`Qwen/Qwen3-Coder-Next` 下载 378,414 次（1,764 Likes），`Qwen/Qwen3-235B-A22B` 下载 186,581 次；OpenRouter 实时上架 `qwen/qwen3.8-max-prime`（1M 上下文，4/12 美元）与 `qwen/qwen3.8-omni-flash`（0.15/0.47 美元）。争议侧，2026 年 10 月 Hirundo 报告称其在特定美国人设下安全编码率下降（HN 243 赞）。",
    "quip": "宣发总吃闷亏，HuggingFace 下载榜和本地电脑里全是它。",
    "roast": "开源界真正干苦力的老黄牛，从 3B 激活的笔记本代码模型到 480B 巨无霸一律给 Apache 2.0。国外本地部署党嘴上追闭源热点，硬盘里静悄悄全塞着 Qwen3-Coder-Next。七月 Qwen 3.8 直接在 X 发完冲上 HN 961 赞，算憋出了声量。十月份被 Hirundo 测出换人设写代码安全率波动这事不能糊弄，出海靠开源打下来的江山，最怕在安全偏置上栽跟头。",
    "tags": [
      "Apache2.0",
      "80B仅激活3B",
      "HF37.8万下载",
      "人设安全争议"
    ],
    "relatedEntities": [
      "huggingface",
      "openrouter",
      "opencode",
      "aider",
      "continue-ide"
    ],
    "sources": [
      {
        "sourceType": "official",
        "label": "Qwen · Qwen3-Coder-Next 官方技术博客 (2026-02-03)",
        "url": "https://qwen.ai/blog?id=qwen3-coder-next"
      },
      {
        "sourceType": "huggingface",
        "label": "HuggingFace · Qwen/Qwen3-Coder-Next (378k 下载 / 1.76k Likes)",
        "url": "https://huggingface.co/Qwen/Qwen3-Coder-Next"
      },
      {
        "sourceType": "openrouter",
        "label": "OpenRouter · qwen/qwen3.8-max-prime (1M ctx · $4/$12)",
        "url": "https://openrouter.ai/qwen/qwen3.8-max-prime"
      },
      {
        "sourceType": "x_pulse",
        "label": "X · @Alibaba_Qwen 发布 Qwen 3.8 原帖 (HN 961 pts)",
        "url": "https://x.com/Alibaba_Qwen/status/2078759124914098291"
      },
      {
        "sourceType": "github",
        "label": "GitHub · QwenLM/qwen-code (31.3k Stars) & Qwen3 (27.8k)",
        "url": "https://github.com/QwenLM/qwen-code"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · Qwen3-Coder 人设安全实测争议 (243 pts / 118 cmts)",
        "url": "https://news.ycombinator.com/item?id=50179706"
      }
    ],
    "events": [
      [
        "2025-07-22",
        "Qwen3-Coder 480B 开源破圈",
        "Apache 2.0 放开旗舰编码权重，HN 获 765 赞。",
        {
          "sourceType": "official",
          "label": "Qwen3-Coder 博客",
          "url": "https://qwenlm.github.io/blog/qwen3-coder/"
        },
        {
          "category": "model",
          "isBoomerang": false
        }
      ],
      [
        "2026-02-03",
        "80B/3B 本地模型登顶下载榜",
        "Qwen3-Coder-Next 以 3B 激活门槛斩获 37.8 万次 HF 下载。",
        {
          "sourceType": "huggingface",
          "label": "HF Model Card",
          "url": "https://huggingface.co/Qwen/Qwen3-Coder-Next"
        },
        {
          "category": "model",
          "isBoomerang": false
        }
      ],
      [
        "2026-10-21",
        "人设代码安全漏洞争议",
        "Hirundo 实测特定人设触发漏洞率上升，登 HN 243 赞热议。",
        {
          "sourceType": "hn_reddit",
          "label": "HN #50179706",
          "url": "https://news.ycombinator.com/item?id=50179706"
        },
        {
          "category": "model",
          "isBoomerang": true
        }
      ]
    ],
    "danmakuSeeds": [
      "Meta 翻车之后，本地跑模型的默认选项早就悄悄换成了 Qwen",
      "80B 只激活 3B，笔记本风扇都不怎么转就能写代码",
      "人设触发漏洞率波动这个瓜值得官方发一篇技术复盘"
    ],
    "openRouterStats": {
      "pricing": "1M ctx · $4/$12"
    }
  },
  {
    "id": "glm-5",
    "name": "GLM-5（5.2 / 5.3 / 5.4）",
    "short": "GLM-5.4",
    "vendor": "智谱 Z.ai",
    "aliases": "智谱 Zhipu Z.ai GLM-5 GLM-5.3 GLM-5.4",
    "entityType": "model",
    "tier": "三连千赞 · 架构黑马",
    "rankTier": "hammer",
    "baseScore": 89,
    "penalties": [
      2.2,
      1.5
    ],
    "baseReason": "MIT 宽松协议开源，2026 年下半年 GLM-5.3 / 5.3-Flash / 5.4 连续三次轰出 HN 1,100+ 赞首页，首创 Loop Transformer 泛化编码架构，OpenRouter 仅 $1.40/$4.40，HF 下载超 12.3 万",
    "penaltyReasons": [
      "海外主流商业 IDE（如 Cursor Ultra）将其排除在周额度池外，个人开发者直连渠道受限",
      "轻量化 Flash 档与满血档在跨多文件复杂重构上的稳定性仍有落差"
    ],
    "summary": "MIT 开源连霸三轮 HN 千赞首页，GLM-5.4 祭出 Loop Transformer，OpenRouter 定价 $1.40/$4.40。",
    "data": "智谱（Z.ai）在 2026 年完成海外工程口碑大逆袭：6 月 13 日唐杰在 X 官宣 GLM 5.2（HN 772 赞）；8 月 14 日发布主打编程与网络攻防能力的 GLM-5.3（HN 1,171 赞、583 评）；8 月 26 日推出 GLM-5.3-Flash（HN 1,132 赞）；11 月 23 日发布采用首个 Loop Transformer 架构面向泛化编码的 GLM-5.4（HN 1,191 赞、387 评）。OpenRouter 实时上架 `z-ai/glm-5.4`（1.05M 上下文，1.40 美元输入 / 4.40 美元输出）；HuggingFace 仓 `zai-org/GLM-5` 实测下载 123,613 次、获 2,016 Likes；GitHub 配套仓 `zai-org/Open-AutoGLM` 达 26,761 Stars。",
    "quip": "三个月连砸三次 HN 一千一百赞首页，MIT 开源把海外程序员干服了。",
    "roast": "早年总被调侃论文味重、存在感低，2026 年下半年直接用硬工程打脸。三个月连续三个版本冲上 HN 千赞首页，11 月还真敢在 5.4 里塞进 Loop Transformer 动底层结构，协议痛快给 MIT，OpenRouter 一块四输入四块四输出。现在最大的掣肘不在模型本身，而在海外编辑器订阅池动不动把它挡在门外，想顺手用上还得自己接 OpenRouter 或直连 API。",
    "tags": [
      "三连HN千赞",
      "LoopTransformer",
      "$1.40/$4.40",
      "MIT许可"
    ],
    "relatedEntities": [
      "openrouter",
      "huggingface",
      "opencode",
      "cline"
    ],
    "sources": [
      {
        "sourceType": "official",
        "label": "Z.ai · GLM-5.4 Loop Transformer 官方博客 (2026-11-23)",
        "url": "https://z.ai/blog/glm-5.4"
      },
      {
        "sourceType": "openrouter",
        "label": "OpenRouter · z-ai/glm-5.4 (1.05M ctx · $1.40/$4.40)",
        "url": "https://openrouter.ai/z-ai/glm-5.4"
      },
      {
        "sourceType": "huggingface",
        "label": "HuggingFace · zai-org/GLM-5 (123.6k 下载 / 2.0k Likes)",
        "url": "https://huggingface.co/zai-org/GLM-5"
      },
      {
        "sourceType": "x_pulse",
        "label": "X · 唐杰 @jietang 官宣 GLM 5.2 (HN 772 pts)",
        "url": "https://x.com/jietang/status/2065784751345287314"
      },
      {
        "sourceType": "github",
        "label": "GitHub · zai-org/GLM-5 (7.5k) & Open-AutoGLM (26.7k)",
        "url": "https://github.com/zai-org/GLM-5"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · GLM-5.4 Loop Transformer 热议 (1191 pts / 387 cmts)",
        "url": "https://news.ycombinator.com/item?id=50609685"
      }
    ],
    "events": [
      [
        "2026-06-13",
        "GLM 5.2 预热破冰",
        "海外开发者开始密集试跑，HN 获 772 赞。",
        {
          "sourceType": "x_pulse",
          "label": "@jietang 原帖",
          "url": "https://x.com/jietang/status/2065784751345287314"
        },
        {
          "category": "model",
          "isBoomerang": false
        }
      ],
      [
        "2026-08-14",
        "GLM-5.3 与 Flash 连炸两轮千赞",
        "12 天内两度突破 HN 1,100+ 赞首页。",
        {
          "sourceType": "official",
          "label": "Z.ai GLM-5.3",
          "url": "https://z.ai/blog/glm-5.3"
        },
        {
          "category": "model",
          "isBoomerang": false
        }
      ],
      [
        "2026-11-23",
        "GLM-5.4 推出 Loop Transformer",
        "HN 冲上 1,191 赞，完成下半年三连千赞口碑逆袭。",
        {
          "sourceType": "official",
          "label": "Z.ai GLM-5.4",
          "url": "https://z.ai/blog/glm-5.4"
        },
        {
          "category": "model",
          "isBoomerang": false
        }
      ]
    ],
    "danmakuSeeds": [
      "三个月三次 HN 千赞首页，这波海外技术口碑真靠实打实的代码赢回来的",
      "1.4 美元输入的 1M 上下文，挂在 OpenCode 里跑重构真香",
      "Loop Transformer 终于有人在旗舰开源规模上动真格了"
    ],
    "openRouterStats": {
      "pricing": "1.05M ctx · $1.40/$4.40"
    }
  },
  {
    "id": "kimi-k3",
    "name": "Kimi（K2.5 / K3 / K3.1 Pro）",
    "short": "Kimi K3",
    "vendor": "月之暗面 Moonshot",
    "aliases": "Moonshot 月之暗面 Kimi K2 K2.5 K3 K3.1 Pro",
    "entityType": "model",
    "tier": "开源爆款 · 算力排队",
    "rankTier": "top",
    "baseScore": 89.5,
    "penalties": [
      4.2,
      2.8
    ],
    "baseReason": "Kimi K3 首发轰出 HN 2,107 赞、HuggingFace 下载 36.8 万与 11,943 Likes，推出 KDA 与 Attention Residuals 架构创新，OpenRouter 覆盖 K3（$1.5/$7.5）与 K3.1 Pro（$0.23/$8.1）",
    "penaltyReasons": [
      "多模态 3D 场景同题实测中精细高模疑似外包调用 Tripo 且存在凭空刷道具穿帮，宣传片未显式区分插件产出",
      "C 端高峰期排队明显，算力吃紧直接折损日常高频可用性"
    ],
    "summary": "Kimi K3 斩获 HN 2,107 赞与 HF 1.19 万 Likes。架构创新够硬，但 3D 外包争议与算力排队仍拉分。",
    "data": "月之暗面在 2025–2026 年连续交出高热度开源权重：2025-11 发布 K2 Thinking（HN 936 赞），2026-01 发布原生多模态 K2.5（HN 502 赞），2026-07-16 发布百万上下文 Kimi K3（HN 2,107 赞、1,214 评），7 月 27 日上线 HuggingFace（HN 1,382 赞），实测 `moonshotai/Kimi-K3` 下载 368,883 次、11,943 Likes；10 月 23 日推出 K3.1 Pro（HN 1,096 赞）。OpenRouter 实时上架 `moonshotai/kimi-k3`（1.05M 上下文，1.50/7.50 美元）与 `moonshotai/kimi-k3.1-pro`（0.23/8.10 美元），GitHub 配套 `MoonshotAI/kimi-cli` 达 11,380 Stars。争议侧，社区同题 3D 实测发现其高模疑似调用第三方插件 Tripo 且高峰排队明显。",
    "quip": "HuggingFace 拿下一万两千赞，宣传片里掏折叠车还得谢谢外包。",
    "roast": "把 Kimi 只看成营销号就太小看它了，K3 冲到 HN 两千一赞、HuggingFace 狂揽一万两千个赞，Attention Residuals 开源代码真有东西，金融和长程文档也能打。但它最容易挨骂的毛病也很固定，宣传片剪得像 3A 大厂，真拿去跑 3D 同题实测，主角随地从兜里掏折叠车，精致高模一查疑似请了 Tripo 代工，再加上高峰期排队转圈，很容易让掏钱的人血压飙升。",
    "tags": [
      "HN2107赞",
      "HF1.19万Likes",
      "1M上下文",
      "算力排队"
    ],
    "relatedEntities": [
      "huggingface",
      "openrouter",
      "cursor",
      "opencode"
    ],
    "sources": [
      {
        "sourceType": "official",
        "label": "Moonshot AI · Kimi K3: Open Frontier Intelligence (2026-07-16)",
        "url": "https://www.kimi.com/blog/kimi-k3"
      },
      {
        "sourceType": "official",
        "label": "Moonshot AI · Kimi K3.1 Pro 发布公告 (2026-10-23)",
        "url": "https://www.kimi.ai/blog/kimi-k3-1-pro"
      },
      {
        "sourceType": "huggingface",
        "label": "HuggingFace · moonshotai/Kimi-K3 (368.8k 下载 / 11.9k Likes)",
        "url": "https://huggingface.co/moonshotai/Kimi-K3"
      },
      {
        "sourceType": "openrouter",
        "label": "OpenRouter · moonshotai/kimi-k3.1-pro (1.05M ctx · $0.23/$8.10)",
        "url": "https://openrouter.ai/moonshotai/kimi-k3.1-pro"
      },
      {
        "sourceType": "github",
        "label": "GitHub · MoonshotAI/kimi-cli (11.3k Stars) & kimi-code (8.4k)",
        "url": "https://github.com/MoonshotAI/kimi-cli"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · Kimi K3 首发热议 (2107 pts / 1214 cmts)",
        "url": "https://news.ycombinator.com/item?id=48935342"
      },
      {
        "sourceType": "commentary",
        "label": "葬AI · Kimi 与 Astra 同题实测（3D 插件透明度争议）",
        "url": "https://funeralai.substack.com/p/kimi-533"
      }
    ],
    "events": [
      [
        "2026-07-16",
        "Kimi K3 轰出 HN 2,107 赞",
        "开源百万上下文前沿底座并放出 HuggingFace 权重，海外口碑大涨。",
        {
          "sourceType": "official",
          "label": "Kimi K3 Blog",
          "url": "https://www.kimi.com/blog/kimi-k3"
        },
        {
          "category": "model",
          "isBoomerang": false
        }
      ],
      [
        "2026-10-23",
        "K3.1 Pro 发布破千赞",
        "长程文档与高速版推高商业化声量。",
        {
          "sourceType": "official",
          "label": "K3.1 Pro Blog",
          "url": "https://www.kimi.ai/blog/kimi-k3-1-pro"
        },
        {
          "category": "model",
          "isBoomerang": false
        }
      ],
      [
        "2026-11-13",
        "3D 同题实测遭扒插件外包",
        "精细建模疑似调用 Tripo 且凭空刷道具，宣传与体感落差遭群嘲。",
        {
          "sourceType": "commentary",
          "label": "同题实测原文",
          "url": "https://funeralai.substack.com/p/kimi-533"
        },
        {
          "category": "model",
          "isBoomerang": true
        }
      ]
    ],
    "danmakuSeeds": [
      "K3 在 HuggingFace 拿一万两千赞是真本事，就是别再拿插件效果剪宣传片了",
      "输入两毛三输出八块一，这价格结构一看就是鼓励喂长文档",
      "金融研报和长代码仓读得挺顺，高峰期能不能多加几张卡"
    ],
    "openRouterStats": {
      "pricing": "1.05M ctx · $0.23/$8.10"
    }
  },
  {
    "id": "llama-4",
    "name": "Meta Llama 4（Maverick & Scout）",
    "short": "Llama 4",
    "vendor": "Meta",
    "aliases": "Meta Llama 4 Maverick Scout 刷榜",
    "entityType": "model",
    "tier": "刷榜回旋镖 · 王座易主",
    "rankTier": "watch",
    "baseScore": 79,
    "penalties": [
      11.5,
      6
    ],
    "baseReason": "原生多模态 MoE 架构，OpenRouter 定价低至 $0.10/$0.30（Scout）与 $0.35/$1.00（Maverick），Scout 上下文达 1.31M 且 HF 下载超 10.3 万",
    "penaltyReasons": [
      "向 LMArena 送测满屏表情包的特供实验版刷出 1417 分，公开发布标准权重跌至第 32 名，遭 LMArena 官方发声批评",
      "信任坍塌导致开源社区主力迅速转向 Qwen、DeepSeek、GLM 与 Mistral，丧失开源盟主地位"
    ],
    "summary": "送测特供版刷出 LMArena 1417 分，公开权重一上榜跌至第 32 名，三代开源招牌一周碎光。",
    "data": "Meta 于 2025 年 4 月 5 日发布 Llama 4 Scout 与 Maverick（HN 1,235 赞、658 评）。OpenRouter 实时上架 `meta-llama/llama-4-maverick`（524k 上下文，0.35/1.00 美元）与 `meta-llama/llama-4-scout`（1.31M 上下文，0.10/0.30 美元）；HuggingFace 仓 `Llama-4-Scout-17B-16E-Instruct` 下载 103,505 次、1,409 Likes，`Maverick` 仅下载 21,604 次、536 Likes。发布数日内媒体与社区揭露，Meta 送审 LMArena 拿到 1417 分的是刻意迎合人类偏好的实验话痨变体，公开权重单独上榜后滑落至约第 32 名（The Verge 报道、HN 347 赞），LMArena 随即发文声明其行为不符合榜单预期并收紧送测规范。",
    "quip": "海报上写着 1417 分拳打闭源，解压权重一看排在第三十二。",
    "roast": "开源界最具教学意义的信任破产现场。发布会图上高高挂着 LMArena 1417 分，结果网友把公开发布的权重拉下来一测，货不对板直接掉到第 32 名，原来送去盲测的是个疯狂发表情包凑字数的特供话痨版。LMArena 官方被迫发声明补漏洞，Meta 三代攒下来的开源盟主口碑一周清零，便宜了后面排队的 Qwen 和 DeepSeek。",
    "tags": [
      "LMArena特供版",
      "跌至第32名",
      "HF下载落后",
      "口碑雪崩"
    ],
    "relatedEntities": [
      "lmarena",
      "huggingface",
      "openrouter"
    ],
    "sources": [
      {
        "sourceType": "official",
        "label": "Meta AI · The Llama 4 herd 发布公告 (2025-04-05)",
        "url": "https://ai.meta.com/blog/llama-4-multimodal-intelligence/"
      },
      {
        "sourceType": "openrouter",
        "label": "OpenRouter · meta-llama/llama-4-maverick ($0.35/$1.00)",
        "url": "https://openrouter.ai/meta-llama/llama-4-maverick"
      },
      {
        "sourceType": "huggingface",
        "label": "HuggingFace · Llama-4-Scout (103.5k 下载) & Maverick (21.6k)",
        "url": "https://huggingface.co/meta-llama/Llama-4-Maverick-17B-128E-Instruct"
      },
      {
        "sourceType": "benchmark",
        "label": "LMArena · 标准公开权重评测与透明新规",
        "url": "https://lmarena.ai/"
      },
      {
        "sourceType": "commentary",
        "label": "The Verge · Meta got caught gaming AI benchmarks",
        "url": "https://www.theverge.com/meta/645012/meta-llama-4-maverick-benchmarks-gaming"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · Meta 刷榜争议讨论 (347 pts / 161 cmts)",
        "url": "https://news.ycombinator.com/item?id=43620452"
      }
    ],
    "events": [
      [
        "2025-04-05",
        "高调晒 1417 分发布",
        "发布图表突出实验版盲测高分，HN 冲至 1,235 赞。",
        {
          "sourceType": "official",
          "label": "Meta AI Blog",
          "url": "https://ai.meta.com/blog/llama-4-multimodal-intelligence/"
        },
        {
          "category": "model",
          "isBoomerang": false
        }
      ],
      [
        "2025-04-08",
        "特供版刷榜遭扒皮",
        "媒体与社区坐实送测版与公开权重货不对板。",
        {
          "sourceType": "commentary",
          "label": "The Verge",
          "url": "https://www.theverge.com/meta/645012/meta-llama-4-maverick-benchmarks-gaming"
        },
        {
          "category": "model",
          "isBoomerang": true
        }
      ],
      [
        "2025-04-11",
        "公开版跌至第 32 名",
        "LMArena 单独评测公开权重并修订送测透明规则。",
        {
          "sourceType": "benchmark",
          "label": "LMArena",
          "url": "https://lmarena.ai/"
        },
        {
          "category": "model",
          "isBoomerang": true
        }
      ]
    ],
    "danmakuSeeds": [
      "送审的是表情包话痨特供版，开源的是沉默第 32 名",
      "看 HuggingFace 下载量就知道社区用脚投票有多狠",
      "Meta 亲手把开源王座打包快递给了 Qwen 和 DeepSeek"
    ],
    "openRouterStats": {
      "pricing": "$0.35/$1.00"
    }
  },
  {
    "id": "bytedance-seed",
    "name": "字节跳动 Seed（UI-TARS / BAGEL / Seed-Coder）",
    "short": "字节 Seed",
    "vendor": "字节跳动",
    "aliases": "ByteDance Seed UI-TARS BAGEL Seed-Coder 豆包",
    "entityType": "model",
    "tier": "开源多面手 · 旗舰待交卷",
    "rankTier": "solid",
    "baseScore": 83,
    "penalties": [
      4.5,
      3
    ],
    "baseReason": "UI-TARS（GitHub 1.17 万星 / HF 629 Likes）与 BAGEL（HF 1,227 Likes）在 GUI 操作与统一多模态开源赛道口碑扎实，团队算力与人才配置顶级",
    "penaltyReasons": [
      "通用旗舰推理与代码底座在海外独立榜与社区存在感落后于同体量竞争对手",
      "内部多线并行曾导致研发调度层臃肿，2026 年底调整为九方向直报重整旗鼓"
    ],
    "summary": "UI-TARS 与 BAGEL 开源口碑扎实，但通用旗舰代码模型在海外主流榜单仍待交出硬成绩。",
    "data": "字节跳动 Seed 团队在垂直开源方向交付频繁：`bytedance/UI-TARS` 在 GitHub 累计 11,713 Stars，HuggingFace `ByteDance-Seed/UI-TARS-1.5-7B` 获 15,226 下载与 629 Likes，统一多模态模型 `ByteDance-Seed/BAGEL-7B-MoT` 获 1,227 Likes，另有 `ByteDance-Seed/Seed-Coder` 面向代码生成开源。组织与商业层面，2026 年 12 月媒体与评论披露其将预训练、RL、多模态等九个细分方向改为直接向最高层汇报以减少中间层损耗，但调整后的下一代通用旗舰在海外主流公开榜尚未形成同题压制。",
    "quip": "UI-TARS 和 BAGEL 开源做得挺地道，就是通用大旗舰总像在蓄力读条。",
    "roast": "字节有钱有卡有顶配研究员，垂直赛道交出来的 UI-TARS 和 BAGEL 开源质量都不错，做 GUI 操作和多模态的团队都在用。唯独通用旗舰底座这块，看着隔壁几家轮流冲 HN 千赞，Seed 憋到年底干脆砍掉中间调度层让九路人马直报老板。架构精简是好事，接下来少发组织通稿，直接拿一份海外榜单能打的开源权重交卷最省口水。",
    "tags": [
      "UI-TARS万星",
      "BAGEL多模态",
      "九人直报",
      "旗舰待验证"
    ],
    "relatedEntities": [
      "trae",
      "huggingface",
      "browser-use"
    ],
    "sources": [
      {
        "sourceType": "github",
        "label": "GitHub · bytedance/UI-TARS (11.7k Stars)",
        "url": "https://github.com/bytedance/UI-TARS"
      },
      {
        "sourceType": "github",
        "label": "GitHub · ByteDance-Seed/Seed-Coder 官方代码模型仓",
        "url": "https://github.com/ByteDance-Seed/Seed-Coder"
      },
      {
        "sourceType": "huggingface",
        "label": "HuggingFace · ByteDance-Seed/BAGEL-7B-MoT (1,227 Likes)",
        "url": "https://huggingface.co/ByteDance-Seed/BAGEL-7B-MoT"
      },
      {
        "sourceType": "huggingface",
        "label": "HuggingFace · ByteDance-Seed/UI-TARS-1.5-7B (15.2k 下载)",
        "url": "https://huggingface.co/ByteDance-Seed/UI-TARS-1.5-7B"
      },
      {
        "sourceType": "official",
        "label": "HuggingFace · ByteDance-Seed 官方组织主页",
        "url": "https://huggingface.co/ByteDance-Seed"
      }
    ],
    "events": [
      [
        "2025-05",
        "UI-TARS 与 BAGEL 开源破圈",
        "GUI 操作与统一多模态开源权重在 GitHub 与 HF 收获高星高赞。",
        {
          "sourceType": "huggingface",
          "label": "HF ByteDance-Seed",
          "url": "https://huggingface.co/ByteDance-Seed/BAGEL-7B-MoT"
        },
        {
          "category": "model",
          "isBoomerang": false
        }
      ],
      [
        "2026-12-08",
        "组织砍调度层直报蓄力",
        "九个核心研发方向直报最高层，等待下一代旗舰成绩单。",
        {
          "sourceType": "official",
          "label": "ByteDance-Seed 开源页",
          "url": "https://huggingface.co/ByteDance-Seed"
        },
        {
          "category": "model",
          "isBoomerang": false
        }
      ]
    ],
    "danmakuSeeds": [
      "UI-TARS 做桌面和网页定位确实顺手，Seed 垂直小模型比大旗舰更出圈",
      "算力家底国内数一数二，该交一张 HN 两千赞的开源大卷了",
      "砍掉中间层挺果断，少开汇报会多放权重"
    ]
  },
  {
    "id": "mistral-large-4",
    "name": "Mistral Large 4 & Devstral",
    "short": "Mistral Large 4",
    "vendor": "Mistral AI",
    "aliases": "Mistral Large 4 Devstral 欧洲开源",
    "entityType": "model",
    "tier": "欧洲独苗 · 真放权重",
    "rankTier": "top",
    "baseScore": 88,
    "penalties": [
      2.5,
      1.5
    ],
    "baseReason": "2026 年 10 月发布 Mistral Large 4（HN 2,044 赞）并于三周后直接放出开源权重（HN 1,732 赞），OpenRouter 1.05M 上下文仅 $0.70/$2.10，Devstral 在本地代码 Agent 场景口碑扎实",
    "penaltyReasons": [
      "在极端复杂长程多文件工程上仍略逊于顶配闭源旗舰",
      "中文语料与国内生态工具适配深度弱于国产开源阵营"
    ],
    "summary": "一个月两度霸榜 HN（2,044 赞发布 + 1,732 赞放权重），OpenRouter 百万上下文仅 $0.70/$2.10。",
    "data": "欧洲模型主力 Mistral AI 在 2026 年 10 月 6 日发布 Mistral Large 4（HN 2,044 赞、1,214 评），并紧接着于 10 月 29 日直接开放开源权重（HN 1,732 赞、441 评），兑现欧洲开放权重旗帜承诺。OpenRouter 实时上架 `mistralai/mistral-large-4-0`，提供 1,048,576 上下文与 0.70 美元输入 / 2.10 美元输出每百万 Token；面向编码 Agent 推出的 `mistralai/Devstral-Small-2505` 在 HuggingFace 获 868 Likes（同门 Mixtral/Mistral 经典仓下载仍稳居数十万级）。",
    "quip": "月初发旗舰拿两千赞，月底直接把权重放出来再拿一千七百赞。",
    "roast": "当 Meta 靠特供版把开源招牌砸碎、各家大厂都在找借口转闭源时，法国人反手交了份最体面的答卷。十月初发 Large 4 先拿两千赞，没等大家猜它开不开源，月底直接把权重甩出来再收一千七百赞。OpenRouter 七毛输入两块一输出，配 1M 上下文，对欧洲合规团队和爱本地跑模型的开发者来说简直是及时雨，就是中文细腻度确实别指望它打赢国产模型。",
    "tags": [
      "HN两千赞",
      "放出开源权重",
      "$0.70/$2.10",
      "Devstral代码"
    ],
    "relatedEntities": [
      "huggingface",
      "openrouter",
      "openhands",
      "cline"
    ],
    "sources": [
      {
        "sourceType": "official",
        "label": "Mistral AI · Mistral Large 4 发布公告 (2026-10-06)",
        "url": "https://mistral.ai/news/mistral-large-4/"
      },
      {
        "sourceType": "official",
        "label": "Mistral AI · 开源 Mistral Large 4 权重 (2026-10-29)",
        "url": "https://mistral.ai/news/mistral-large-4-oss/"
      },
      {
        "sourceType": "openrouter",
        "label": "OpenRouter · mistralai/mistral-large-4-0 (1.05M ctx · $0.70/$2.10)",
        "url": "https://openrouter.ai/mistralai/mistral-large-4-0"
      },
      {
        "sourceType": "huggingface",
        "label": "HuggingFace · mistralai/Devstral-Small-2505 (868 Likes)",
        "url": "https://huggingface.co/mistralai/Devstral-Small-2505"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · Mistral Large 4 权重开源热议 (1732 pts / 441 cmts)",
        "url": "https://news.ycombinator.com/item?id=50289418"
      }
    ],
    "events": [
      [
        "2026-10-06",
        "Mistral Large 4 首发 2,044 赞",
        "百万上下文旗舰引爆海外开发者社区。",
        {
          "sourceType": "official",
          "label": "Mistral Blog",
          "url": "https://mistral.ai/news/mistral-large-4/"
        },
        {
          "category": "model",
          "isBoomerang": false
        }
      ],
      [
        "2026-10-29",
        "三周后直接开放开源权重",
        "不玩安全拖延，直接开源再获 HN 1,732 赞。",
        {
          "sourceType": "official",
          "label": "Mistral OSS 公告",
          "url": "https://mistral.ai/news/mistral-large-4-oss/"
        },
        {
          "category": "model",
          "isBoomerang": false
        }
      ]
    ],
    "danmakuSeeds": [
      "说开源就真在三周后把权重甩出来，隔壁某厂脸疼不疼",
      "七毛钱百万上下文，欧洲开源最后的体面全靠它撑着",
      "Devstral 配 OpenHands 跑中小型仓库挺顺手"
    ],
    "openRouterStats": {
      "pricing": "1.05M ctx · $0.70/$2.10"
    }
  },
  {
    "id": "stepfun-step-5",
    "name": "阶跃星辰 Step-5 & Step-3.5",
    "short": "Step-5",
    "vendor": "阶跃星辰 StepFun",
    "aliases": "StepFun 阶跃星辰 Step-5 Step-3.5 GOT-OCR",
    "entityType": "model",
    "tier": "低调多模态 · 帕累托新秀",
    "rankTier": "solid",
    "baseScore": 82,
    "penalties": [
      3,
      2
    ],
    "baseReason": "Step-5 1M 上下文 MoE 登陆 OpenRouter（$1.00/$2.70）登上 HN 150 赞，HF 开源 Step-3.5-Flash 下载 17.9 万、GOT-OCR2.0 获 1,562 Likes",
    "penaltyReasons": [
      "海外独立编码与长程 Agent 基准覆盖度仍偏少，生态第三方工具默认集成度低",
      "C 端与开发者品牌声量远低于同期 DeepSeek/Qwen/Kimi"
    ],
    "summary": "1M 上下文 Step-5 登陆 OpenRouter 仅 $1/$2.70，HF 开源 Step-3.5-Flash 与 GOT-OCR 扎实好用。",
    "data": "阶跃星辰于 2026 年 9 月 20 日推出百万上下文 MoE 旗舰 Step 5 Preview（HN 141 赞），10 月 8 日上架 OpenRouter 引发海外性价比讨论（HN 150 赞）。OpenRouter 实时目录显示 `stepfun/step-5` 支持 1,048,576 上下文，定价 1.00 美元输入 / 2.70 美元输出每百万 Token（`step-3.7-flash` 仅 0.20/1.15 美元）。HuggingFace 开源侧表现稳健：`stepfun-ai/Step-3.5-Flash` 累计下载 179,272 次（827 Likes），文档视觉模型 `GOT-OCR2_0` 获 107,148 下载与 1,562 Likes。",
    "quip": "闷声把 1M 上下文干到一块钱，GOT-OCR 倒是早就悄悄进了无数人的工具箱。",
    "roast": "国内大模型里存在感最低调的一家，不爱在热搜上吵架，闷头把 OCR 和多模态开源做得挺扎实，GOT-OCR 2.0 早就成了很多文档管线的默认组件。Step-5 挂上 OpenRouter 一块输入两块七输出配百万上下文，在 HN 冒了个小水花，想真正杀进开发者主力池，还得拿出能在 SWE 和长程工具调用上硬碰硬的公开实测成绩。",
    "tags": [
      "$1.00/$2.70",
      "1M上下文MoE",
      "GOT-OCR口碑",
      "声量偏低调"
    ],
    "relatedEntities": [
      "openrouter",
      "huggingface"
    ],
    "sources": [
      {
        "sourceType": "official",
        "label": "StepFun · Step 5 Preview 官方技术页 (2026-09-20)",
        "url": "https://www.stepfun.com/step-5-preview"
      },
      {
        "sourceType": "openrouter",
        "label": "OpenRouter · stepfun/step-5 (1.05M ctx · $1.00/$2.70)",
        "url": "https://openrouter.ai/stepfun/step-5"
      },
      {
        "sourceType": "huggingface",
        "label": "HuggingFace · stepfun-ai/Step-3.5-Flash (179k 下载 / 827 Likes)",
        "url": "https://huggingface.co/stepfun-ai/Step-3.5-Flash"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · Step 5 Preview 登陆 OpenRouter (150 pts / 39 cmts)",
        "url": "https://news.ycombinator.com/item?id=50007764"
      }
    ],
    "events": [
      [
        "2026-09-20",
        "Step 5 Preview 发布",
        "推出 1M 上下文 MoE 架构，主打成本效益前沿。",
        {
          "sourceType": "official",
          "label": "StepFun 官方页",
          "url": "https://www.stepfun.com/step-5-preview"
        },
        {
          "category": "model",
          "isBoomerang": false
        }
      ],
      [
        "2026-10-08",
        "上架 OpenRouter 引发海外试跑",
        "以低单价和大窗口登上 HN 150 赞。",
        {
          "sourceType": "hn_reddit",
          "label": "HN #50007764",
          "url": "https://news.ycombinator.com/item?id=50007764"
        },
        {
          "category": "model",
          "isBoomerang": false
        }
      ]
    ],
    "danmakuSeeds": [
      "GOT-OCR 2.0 早就用上了，居然不知道是他们家的",
      "Step-5 在 OpenRouter 定价挺克制，适合拿来扫大文档",
      "技术不差，市场部好像一直处于休假状态"
    ],
    "openRouterStats": {
      "pricing": "1.05M ctx · $1.00/$2.70"
    }
  },
  {
    "id": "wan-video",
    "name": "阿里 Wan / HappyWan（视频生成）",
    "short": "Wan / HappyWan",
    "vendor": "阿里云",
    "aliases": "阿里巴巴 通义万相 Wan2.1 Wan2.2 HappyWan 视频模型",
    "entityType": "model",
    "tier": "开源视频战神 · 三分之一价",
    "rankTier": "top",
    "baseScore": 86,
    "penalties": [
      2.8,
      1.5
    ],
    "baseReason": "HuggingFace 开源 Wan2.1/Wan2.2 均斩获 16 万+ 月下载与上千 Likes 成为开源视频基座，HappyWan 商业长镜头实测一镜到底无遮罩欺骗且价格仅竞品三分之一",
    "penaltyReasons": [
      "前期快乐系列（HappyHorse / HappyOyster）测试波动拉低了社区初印象",
      "除长镜头与定价外，跨复杂物理交互的标准化独立评测仍偏少"
    ],
    "summary": "HF 开源视频下载均破 16 万，HappyWan 长镜头实测不靠遮罩糊弄，价钱只有竞品三分之一。",
    "data": "阿里 Wan 开源视频模型家族在 HuggingFace 形成高活跃生态：`Wan-AI/Wan2.2-Animate-14B` 实测下载 167,980 次（1,331 Likes），`Wan-AI/Wan2.1-T2V-A14B` / `Wan2.1-T2V-14B` 下载 165,596 次（1,606 Likes）。商业服务侧，2026 年 12 月独立同题实测显示，HappyWan 在连续长镜头运镜调度上未出现竞品 Seedance 2.5 的暂停与遮罩拼接现象，且单次调用价格约为后者三分之一。",
    "quip": "嘴上说被前两代测怕了不想测，跑完一看长镜头真没糊弄，还省三分之二钱。",
    "roast": "开源视频圈真正靠权重说话的狠人，Wan2.1 和 Wan2.2 在 HuggingFace 加起来几十万下载，本地出片党几乎人手一份。商业侧 HappyWan 一开始因为同门前两款名字带 Happy 的测试太拉胯，差点被评测者直接跳过，结果手欠跑了一遍长镜头反而反转真香，一镜到底没拿遮罩骗人，收费还只要隔壁三分之一，算是把牌子自己救回来了。",
    "tags": [
      "HF16万+下载",
      "一镜到底",
      "三分之一价",
      "嘴硬真香"
    ],
    "relatedEntities": [
      "huggingface"
    ],
    "sources": [
      {
        "sourceType": "huggingface",
        "label": "HuggingFace · Wan-AI/Wan2.2-Animate-14B (167.9k 下载 / 1.33k Likes)",
        "url": "https://huggingface.co/Wan-AI/Wan2.2-Animate-14B"
      },
      {
        "sourceType": "huggingface",
        "label": "HuggingFace · Wan-AI/Wan2.1-T2V-14B (165.5k 下载 / 1.6k Likes)",
        "url": "https://huggingface.co/Wan-AI/Wan2.1-T2V-14B"
      },
      {
        "sourceType": "official",
        "label": "HuggingFace · Wan-AI 官方开源组织主页",
        "url": "https://huggingface.co/Wan-AI"
      },
      {
        "sourceType": "commentary",
        "label": "葬AI · HappyWan 长镜头与价格实测对比",
        "url": "https://funeralai.substack.com/p/happywan"
      }
    ],
    "events": [
      [
        "2025-07",
        "Wan2.1 / 2.2 称霸开源视频权重",
        "多款 14B 权重在 HF 突破 16 万下载成为本地工作流基座。",
        {
          "sourceType": "huggingface",
          "label": "Wan-AI HF",
          "url": "https://huggingface.co/Wan-AI/Wan2.2-Animate-14B"
        },
        {
          "category": "model",
          "isBoomerang": false
        }
      ],
      [
        "2026-12-09",
        "HappyWan 长镜头嘴硬真香",
        "同题实测运镜连贯且价格为竞品三分之一，扭转系列口碑。",
        {
          "sourceType": "commentary",
          "label": "实测原文",
          "url": "https://funeralai.substack.com/p/happywan"
        },
        {
          "category": "model",
          "isBoomerang": true
        }
      ]
    ],
    "danmakuSeeds": [
      "本地跑 ComfyUI 的谁硬盘里没存过 Wan2.1/2.2",
      "不拿遮罩糊弄长镜头还只收三分之一价，这就够诚意了",
      "下次起名别再叫快乐马快乐生蚝了，差点把好模型耽误了"
    ]
  }
];
