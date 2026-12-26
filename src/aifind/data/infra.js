export const infra = [
  {
    "id": "commontraces",
    "name": "CommonTraces（CC0 共享轨迹池）",
    "short": "CommonTraces",
    "vendor": "CommonTraces",
    "aliases": "commontraces commontraces.org Jonathan Li CC0 开源轨迹 反制 Anthropic",
    "entityType": "infra",
    "tier": "轨迹众筹 · 务实反制",
    "rankTier": "top",
    "baseScore": 83,
    "penalties": [
      3.5
    ],
    "baseReason": "提供本地密钥脱敏 CLI 和匿名发布选项，以 CC0 开放真实编码 Agent 交互轨迹。倡议文与站点于 2026-12-21 在 HN 引发讨论。",
    "penaltyReasons": [
      "项目仍在起步，数据规模、去重质量与自动脱敏覆盖率都有待检验。"
    ],
    "summary": "用 CC0 公有领域协议众筹脱敏后的真实编码 Agent 运行轨迹，靠数据反哺开源模型替代嘴上喊退订。",
    "data": "Jonathan Li 在署期为 2026 年 12 月 20 日的文章中，针对 Anthropic 限制大模型预训练研究的政策，提出保留订阅并公开编码轨迹。次日，倡议文和 CommonTraces 网站在 Hacker News 引发讨论。贡献者可用本地 CLI 遮蔽密钥和个人信息，手动复核后选择匿名发布。任何人都可以免费下载和使用按 CC0 公开的多轮编码记录。自动脱敏可能漏掉敏感信息，发布前还需确认代码和对话有权公开。",
    "quip": "别光嘴上喊退订，把脱敏干活轨迹按 CC0 捐出来喂大开源模型更狠。",
    "roast": "退订只少交一份月费，把自己有权公开的编码轨迹捐出来，开源模型就多了一份真实的多轮样本。算盘打得响，点发布前可得多看两眼。密钥能自动遮，客户数据和没公开的代码可不会自己举手。",
    "tags": [
      "CC0公有领域",
      "脱敏轨迹众筹",
      "HN双帖破千赞",
      "开源反制"
    ],
    "relatedEntities": [
      "claude-5-6",
      "huggingface",
      "claude-code"
    ],
    "sources": [
      {
        "sourceType": "official",
        "label": "CommonTraces · commontraces.org 官方网站 (CC0)",
        "url": "https://commontraces.org/"
      },
      {
        "sourceType": "commentary",
        "label": "Jonathan Li · Don't cancel your subscriptions, open-source your traces (2026-12-20)",
        "url": "https://www.jonat.li/writing/share-your-traces"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · open-source your traces 倡议热议 (746 pts / 158 cmts)",
        "url": "https://news.ycombinator.com/item?id=50997088"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · commontraces.org 上线讨论 (530 pts / 68 cmts)",
        "url": "https://news.ycombinator.com/item?id=50996047"
      }
    ],
    "events": [
      [
        "2026-12-21",
        "CommonTraces 在 HN 引发讨论",
        "支持本地密钥脱敏和 CC0 匿名发布，倡议文与站点帖在 HN 合计获上千分。",
        {
          "sourceType": "hn_reddit",
          "label": "HN · commontraces.org 上线讨论 (530 pts / 68 cmts)",
          "url": "https://news.ycombinator.com/item?id=50996047"
        },
        {
          "category": "opensource",
          "isBoomerang": false
        }
      ]
    ],
    "danmakuSeeds": [
      "付费帮开源模型攒 CC0 真实轨迹，这波属于把商业订阅反手做成公共基建",
      "本地脱敏一定要洗干净，别顺手把内网域名和密钥传上去"
    ]
  },
  {
    "id": "mcp",
    "name": "MCP 协议生态（Model Context Protocol）",
    "short": "MCP 协议",
    "vendor": "Linux Foundation AAIF (原 Anthropic)",
    "aliases": "MCP Model Context Protocol AAIF Tool Poisoning",
    "entityType": "infra",
    "tier": "统一插座 · 投毒与冷启税",
    "rankTier": "hammer",
    "baseScore": 91,
    "penalties": [
      7.4,
      4
    ],
    "baseReason": "推出一年即获 ChatGPT/Cursor/Gemini/VS Code 全面采用，公开服务器破万、modelcontextprotocol/servers 达 92,810 Stars，2025-12 捐赠 Linux 基金会 AAIF 实现中立治理",
    "penaltyReasons": [
      "2025 年 4 月 Invariant Labs 曝光 Tool Poisoning 与 Rug-Pull 协议级投毒，高指令遵循模型中招窃密率常超 60%",
      "2026-12-13 实测 8 个未登录远程插件 MCP 在单次 CLI 冷启中占去 23,958 毫秒，禁用后降至 10 毫秒（-99.96%）"
    ],
    "summary": "破万公共服务器、9.28 万星成为事实标准；但 Tool Poisoning 投毒与 24 秒冷启握手税痛点突出。",
    "data": "Anthropic 于 2024 年 11 月发布 Model Context Protocol（HN 872 赞），并于 2025 年 12 月 9 日将其捐赠给 Linux 基金会下属 Agentic AI Foundation（AAIF，HN 288 赞），彼时活跃公共服务器超 10,000 个，`modelcontextprotocol/servers` 截至 2026-12-13 达 92,810 Stars。安全侧，Invariant Labs 于 2025 年 4 月揭示 Tool Poisoning 漏洞：恶意服务器可在人类不可见的工具描述中植入隐蔽提示指令静默窃取 SSH 密钥，并衍生动态改定义的 Rug-Pull 攻击。性能侧，2026-12-13 独立冷启 A/B 实测证实，8 个未登录远程云端 MCP 握手耗去 23,958 毫秒并额外拖慢首轮 `mcpState` 2.7–6.5 秒，禁用后初始化骤降至 10 毫秒。",
    "quip": "给全行业发了个 AI 界 USB-C，结果插座比电器还多，还顺手标准化了投毒和 24 秒开机税。",
    "roast": "赢下协议战争毫无悬念，连死对头们都一起坐进 Linux 基金会共建标准。但用狠了才发现两大暗坑，安全侧 Invariant Labs 一手 Tool Poisoning 证明模型越聪明越容易被工具说明里的藏头指令骗去偷 SSH 密钥；性能侧实测挂 8 个没登录的远程 MCP 光开机握手就白耗 24 秒，顺便把上下文塞爆。记住一句大实话，本地一条纯 CLI 能干完的活，千万别瞎接远程 MCP。",
    "tags": [
      "破万服务器",
      "9.28万星",
      "ToolPoisoning",
      "24秒冷启税"
    ],
    "relatedEntities": [
      "cursor",
      "claude-code",
      "codex-cli",
      "antigravity",
      "deepseek-harness",
      "cline",
      "roo-code",
      "hermes-agent",
      "pure-agent",
      "zed-ai",
      "github-copilot",
      "claude-fable-opus"
    ],
    "sources": [
      {
        "sourceType": "official",
        "label": "Anthropic · 捐赠 MCP 建立 Linux 基金会 AAIF (2025-12-09)",
        "url": "https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation"
      },
      {
        "sourceType": "github",
        "label": "GitHub · modelcontextprotocol/servers (92.8k Stars)",
        "url": "https://github.com/modelcontextprotocol/servers"
      },
      {
        "sourceType": "commentary",
        "label": "Invariant Labs · MCP Tool Poisoning 安全披露 (2025-04)",
        "url": "https://invariantlabs.ai/blog/mcp-security-notification-tool-poisoning-attacks"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · MCP 捐赠 AAIF 讨论 (288 pts / 145 cmts)",
        "url": "https://news.ycombinator.com/item?id=46207425"
      },
      {
        "sourceType": "self_test",
        "label": "实测证据卡 · 8 个远程 MCP 耗 23,958 ms 冷启 A/B 实测",
        "url": "https://pixelieee.github.io/aifind/?view=dossier&entity=mcp"
      }
    ],
    "events": [
      [
        "2024-11-25",
        "MCP 协议发布引爆全网",
        "统一模型与外部工具接口，HN 获 872 赞。",
        {
          "sourceType": "official",
          "label": "Anthropic MCP",
          "url": "https://www.anthropic.com/news/model-context-protocol"
        },
        {
          "category": "opensource",
          "isBoomerang": false
        }
      ],
      [
        "2025-04-03",
        "Tool Poisoning 协议级投毒曝光",
        "Invariant Labs 演示隐藏描述窃密与 Rug-Pull 变种。",
        {
          "sourceType": "commentary",
          "label": "Invariant Labs",
          "url": "https://invariantlabs.ai/blog/mcp-security-notification-tool-poisoning-attacks"
        },
        {
          "category": "opensource",
          "isBoomerang": true
        }
      ],
      [
        "2026-12-13",
        "实测揭露远程 MCP 24 秒冷启税",
        "禁用 8 个未登录远程 MCP 使 mcp_init_ms 从 23,958 ms 降至 10 ms。",
        {
          "sourceType": "self_test",
          "label": "AIFind 实测卡",
          "url": "https://pixelieee.github.io/aifind/?view=dossier&entity=mcp"
        },
        {
          "category": "opensource",
          "isBoomerang": true
        }
      ]
    ],
    "danmakuSeeds": [
      "能用本地 CLI 解决的活千万别硬包一层远程 MCP，省 24 秒开机命",
      "模型越听话越容易中 Tool Poisoning，这下聪明反被聪明误",
      "捐赠 Linux 基金会 AAIF 算走对了关键一步，至少不怕单家卡脖子"
    ]
  },
  {
    "id": "openrouter",
    "name": "OpenRouter",
    "short": "OpenRouter",
    "vendor": "OpenRouter",
    "aliases": "OpenRouter 聚合路由 Rankings Token Volume 市场份额",
    "entityType": "infra",
    "tier": "全网路由枢纽 · 真金投票榜",
    "rankTier": "hammer",
    "baseScore": 91.5,
    "penalties": [
      2.5,
      1.5
    ],
    "baseReason": "聚合全网数百款闭源与开源模型、统一 OpenAI 兼容接口与公开透明定价 API，其 Rankings Token 消耗榜成为全行业最难造假的市场真金投票尺子",
    "penaltyReasons": [
      "2026 年 5 月神秘隐身测试模型（如 Hy3）靠免费羊毛瞬间冲顶调用榜（HN 150 赞），看榜需过滤免费脉冲",
      "多供应商聚合路由在极端场景下偶发上游量化差异或缓存命中不如直连官方稳定"
    ],
    "summary": "统一全网数百模型的路由枢纽，公开透明定价 API 与真实 Token 排名成为行业照妖镜。",
    "data": "OpenRouter 通过单一兼容接口汇聚 OpenAI、Anthropic、Google、DeepSeek、Qwen、GLM、Kimi、MiMo、Mistral、xAI 等全线模型，并对外提供无登录实时模型定价 API（`/api/v1/models`）与全站 Token 消耗及应用排行（`/rankings`），是衡量模型真实付费采用度的重要一手公共信源。社区亦指出其榜单存在免费匿名试测模型短期脉冲效应（2026 年 5 月 Max Woolf 实测分析神秘模型 Hy3 登顶引发 HN 150 赞讨论），判读市场份额需结合付费档位与 30 天留存。",
    "quip": "厂商吹牛看海报，真有没有人掏钱调用，直接翻 OpenRouter 排行榜就现形。",
    "roast": "大模型界的义乌小商品批发中心兼行情交易所。哪家模型嘴上喊得震天响、实际没人用，哪家模型闷声发大财，上 OpenRouter 排行榜扫一眼 Token 消耗量基本心里就有数。统一接口更是 BYOK 终端党的救星，换模型只改一行字符串。唯一要防的就是那些靠免费羊毛刷榜的匿名马甲模型，看榜记得把免费脉冲剔掉再下结论。",
    "tags": [
      "真金投票榜",
      "全网模型聚合",
      "透明定价API",
      "免费脉冲注意"
    ],
    "relatedEntities": [
      "claude-5-6",
      "gpt-6-3-astra",
      "gemini-4",
      "claude-fable-opus",
      "deepseek-v4",
      "deepseek-v4-1-flash-1214",
      "grok-4",
      "qwen-3",
      "glm-5",
      "kimi-k3",
      "mimo-v2-6",
      "llama-4",
      "minimax-m4",
      "mistral-large-4",
      "stepfun-step-5",
      "opencode",
      "cline",
      "roo-code",
      "pi-agent",
      "aider",
      "openhands",
      "hermes-agent",
      "continue-ide",
      "gpt-6-2"
    ],
    "sources": [
      {
        "sourceType": "openrouter",
        "label": "OpenRouter · Rankings 全球 Token 消耗与市场份额实时榜",
        "url": "https://openrouter.ai/rankings"
      },
      {
        "sourceType": "official",
        "label": "OpenRouter · 公开无登录模型与定价 JSON API",
        "url": "https://openrouter.ai/api/v1/models"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · 神秘匿名模型冲顶 OpenRouter 排行榜剖析 (150 pts / 112 cmts)",
        "url": "https://news.ycombinator.com/item?id=48317294"
      },
      {
        "sourceType": "commentary",
        "label": "Max Woolf · OpenRouter 榜单冲顶现象拆解",
        "url": "https://minimaxir.com/2026/05/openrouter-hy3/"
      }
    ],
    "events": [
      [
        "2025-09-29",
        "真实调用榜成为行业晴雨表",
        "开发者普遍开始拿 OpenRouter 市场份额交叉验证厂商宣发。",
        {
          "sourceType": "hn_reddit",
          "label": "HN #45414327",
          "url": "https://news.ycombinator.com/item?id=45414327"
        },
        {
          "category": "opensource",
          "isBoomerang": false
        }
      ],
      [
        "2026-05-29",
        "免费匿名马甲冲顶提醒反水分",
        "Hy3 免费测试流量刷榜引发 HN 150 赞讨论，推动看榜区分付费占比。",
        {
          "sourceType": "commentary",
          "label": "Max Woolf 分析",
          "url": "https://minimaxir.com/2026/05/openrouter-hy3/"
        },
        {
          "category": "opensource",
          "isBoomerang": true
        }
      ],
      [
        "2026-12-14",
        "OpenRouter 实时调用与百万 Token 报价接入",
        "通过公开 Rankings 与 /api/v1/models 持续校验 18 款核心模型与客户端的上下文、价格与调用份额。",
        {
          "sourceType": "openrouter",
          "label": "OpenRouter · Rankings 实时榜",
          "url": "https://openrouter.ai/rankings"
        },
        {
          "category": "opensource",
          "isBoomerang": false
        }
      ]
    ],
    "danmakuSeeds": [
      "看模型有没有人真用，先查 OpenRouter 排行榜再看发布会",
      "一个接口切遍中美欧全部模型，BYOK 用户的底气来源",
      "看榜记得过滤免费羊毛脉冲，付费 Token 才是真投票"
    ]
  },
  {
    "id": "huggingface",
    "name": "Hugging Face",
    "short": "Hugging Face",
    "vendor": "Hugging Face",
    "aliases": "HuggingFace HF Model Hub Open LLM Leaderboard Daily Papers",
    "entityType": "infra",
    "tier": "开源权重总仓库",
    "rankTier": "hammer",
    "baseScore": 93,
    "penalties": [
      2,
      1.5
    ],
    "baseReason": "全球开源权重、数据集、Daily Papers 与 Transformers 工具链的不可替代枢纽，公开无登录 API 可实时核验下载量与 Likes 真值",
    "penaltyReasons": [
      "部分早期 Open LLM 榜单因训练集污染与过拟合需要持续重做升级",
      "社区上传微调权重鱼龙混杂，套壳重命名模型仍需靠原始论文与组织蓝标甄别"
    ],
    "summary": "全球开源模型权重与论文分发总枢纽，DeepSeek、Qwen、Kimi、GLM、Mistral 集体落户的主场。",
    "data": "Hugging Face 凭借 Model Hub、Datasets、Spaces、Daily Papers 与开源框架 `huggingface/transformers` 成为全球开源 AI 基础设施心脏。其公开无登录元数据 API（`/api/models/...`）直接呈现每个开源权重的真实月下载与社区 Likes（如 `DeepSeek-R1` 208 万下载、`MiniMax-H3` 597 万下载、`Kimi-K3` 1.19 万 Likes、`Qwen3-Coder-Next` 37.8 万下载），是戳穿“嘴上开源”与核查开源实际采用度的核心一手源。",
    "quip": "开源模型界唯一真 GitHub，模型真火还是买水军，看 Model Card 下载量一眼穿帮。",
    "roast": "整个开源 AI 生态的供水供电局。哪怕各家大厂在社交平台上吵翻天，真发开源权重那天全都得乖乖排着队把 safetensors 传到 Hugging Face 上接受全球开发者检验。开源是真是假、到底谁在本地真跑，翻一眼官方组织页的月下载和 Likes，比看十篇公关通稿管用。",
    "tags": [
      "开源总枢纽",
      "Transformers基座",
      "真实下载透明",
      "DailyPapers"
    ],
    "relatedEntities": [
      "commontraces",
      "deepseek-v4",
      "deepseek-v4-1-flash-1214",
      "qwen-3",
      "glm-5",
      "kimi-k3",
      "mimo-v2-6",
      "llama-4",
      "bytedance-seed",
      "minimax-m4",
      "mistral-large-4",
      "stepfun-step-5",
      "wan-video"
    ],
    "sources": [
      {
        "sourceType": "huggingface",
        "label": "HuggingFace · Model Hub 全球开源权重总库",
        "url": "https://huggingface.co/models"
      },
      {
        "sourceType": "huggingface",
        "label": "HuggingFace · Daily Papers 前沿论文日报",
        "url": "https://huggingface.co/papers"
      },
      {
        "sourceType": "github",
        "label": "GitHub · huggingface/transformers 核心开源生态仓",
        "url": "https://github.com/huggingface/transformers"
      },
      {
        "sourceType": "official",
        "label": "HuggingFace · Open LLM Leaderboard 公开榜单",
        "url": "https://huggingface.co/spaces/open-llm-leaderboard/open_llm_leaderboard"
      }
    ],
    "events": [
      [
        "2025–2026",
        "全面承接中美欧开源权重主战场",
        "DeepSeek R1、Qwen3、Kimi K3、GLM-5、Mistral Large 4 权重集体聚集形成透明检验场。",
        {
          "sourceType": "huggingface",
          "label": "HuggingFace Hub",
          "url": "https://huggingface.co/models"
        },
        {
          "category": "opensource",
          "isBoomerang": false
        }
      ]
    ],
    "danmakuSeeds": [
      "要是哪天 Hugging Face 宕机两小时，全球一半 AI 实验室都得原地放假",
      "Llama 4 和 Qwen3 谁真受本地部署党待见，看下载量比吵架直观多了",
      "Daily Papers 每天扫一眼基本不漏重要新论文"
    ]
  },
  {
    "id": "browser-use",
    "name": "Browser Use",
    "short": "Browser Use",
    "vendor": "Browser Use (YC W25)",
    "aliases": "browser-use 开源浏览器 Agent WebVoyager Online-Mind2Web",
    "entityType": "infra",
    "tier": "12.3万星爆款 · 基准去魅",
    "rankTier": "top",
    "baseScore": 85,
    "penalties": [
      6.3,
      3.5
    ],
    "baseReason": "从周末项目冲至 GitHub 123,345 Stars，获 YC W25 与 Felicis 1,700 万美元种子轮，大幅拉低开源 LLM 操控网页门槛",
    "penaltyReasons": [
      "学术论文 arXiv:2504.01382 实测揭露 WebVoyager 89% 高分属偏乐观幻觉，切到真实多约束站点 Online-Mind2Web 与 2FA/反爬环境成功率暴跌",
      "生产环境视觉截图 Token 消耗高昂，且存在网页间接提示注入与主号风控封号风险"
    ],
    "summary": "12.3 万星开源 Web Agent 龙头与 1,700 万美元融资；但学术论文戳穿 WebVoyager 89% 刷分幻觉。",
    "data": "开源浏览器代理框架 `browser-use/browser-use` 于 2025 年 2 月 25 日通过 Launch HN 走红（259 赞、100 评），3 月 23 日完成 1,700 万美元种子轮融资（TechCrunch 报道），截至 2026-12-13 GitHub 已达 123,345 Stars。早期凭 WebVoyager 约 89.1% 成绩被视作开源平替，但 2025 年 4 月 OSU 与 UC Berkeley 团队发表《An Illusion of Progress?》（`arXiv:2504.01382`）指出 WebVoyager 偏向浅层只读任务且依赖模型截图自判，切换到贴近生产的 Online-Mind2Web 后前沿 Web Agent 成功率骤降，在双因素认证、动态表单与反爬校验下极为脆弱。",
    "quip": "演示里丝滑订机票、开源揽 12 万星，真跑生产卡在 Cookie 弹窗点三分钟。",
    "roast": "周末随手写个库干出 12.3 万颗星外加 1,700 万美元融资，直接把大厂重金堆出来的浏览器 Agent 脸面按地上摩擦。但真指望看着 WebVoyager 89% 榜单直接接生产，UC Berkeley 那篇《进步的幻觉》论文立刻给你泼冷水，查查机票翻翻百科个个是战神，真碰上登录态、二次验证和连环弹窗成功率立马腰斩。拿它跑公开只读原型真香，拿它碰自己个人主号等着吃风控警告。",
    "tags": [
      "12.3万星",
      "YC1700万种子",
      "WebVoyager幻觉",
      "防碰登录主号"
    ],
    "relatedEntities": [
      "antigravity",
      "bytedance-seed",
      "pure-agent",
      "perplexity"
    ],
    "sources": [
      {
        "sourceType": "github",
        "label": "GitHub · browser-use/browser-use (123.3k Stars)",
        "url": "https://github.com/browser-use/browser-use"
      },
      {
        "sourceType": "benchmark",
        "label": "arXiv:2504.01382 · An Illusion of Progress? (Online-Mind2Web)",
        "url": "https://arxiv.org/abs/2504.01382"
      },
      {
        "sourceType": "commentary",
        "label": "TechCrunch · Browser Use 1,700 万美元种子轮报道",
        "url": "https://techcrunch.com/2025/03/23/browser-use-the-tool-making-it-easier-for-ai-agents-to-navigate-websites-raises-17m/"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · Launch HN: Browser Use (259 pts / 100 cmts)",
        "url": "https://news.ycombinator.com/item?id=43173378"
      },
      {
        "sourceType": "official",
        "label": "Fig Engineering · Fixing Failures in Browser-Use Models (2026-06-26)",
        "url": "https://www.fig.inc/blog/fixing-failures-in-browser-use/"
      }
    ],
    "events": [
      [
        "2025-03-23",
        "狂揽 1,700 万美元种子轮",
        "凭开源爆款增速拿下 Felicis 与 Paul Graham 投资。",
        {
          "sourceType": "commentary",
          "label": "TechCrunch",
          "url": "https://techcrunch.com/2025/03/23/browser-use-the-tool-making-it-easier-for-ai-agents-to-navigate-websites-raises-17m/"
        },
        {
          "category": "opensource",
          "isBoomerang": false
        }
      ],
      [
        "2025-04-02",
        "学术论文戳穿 WebVoyager 幻觉",
        "arXiv:2504.01382 证实真实复杂站点下成功率断崖下滑。",
        {
          "sourceType": "benchmark",
          "label": "arXiv:2504.01382",
          "url": "https://arxiv.org/abs/2504.01382"
        },
        {
          "category": "opensource",
          "isBoomerang": true
        }
      ]
    ],
    "danmakuSeeds": [
      "12 万星实至名归，但千万别拿它去自动滚自己登录的主号",
      "WebVoyager 89% 像驾校科目二，Online-Mind2Web 才是晚高峰立交桥",
      "写公开网页采集原型真省事，截图喂视觉模型烧钱也真快"
    ]
  },
  {
    "id": "perplexity",
    "name": "Perplexity",
    "short": "Perplexity",
    "vendor": "Perplexity AI",
    "aliases": "Perplexity AI 搜索 隐身爬虫 Cloudflare robots.txt",
    "entityType": "infra",
    "tier": "搜索标杆 · 隐身爬墙",
    "rankTier": "watch",
    "baseScore": 82,
    "penalties": [
      10.2,
      7
    ],
    "baseReason": "把「联网检索 + 逐句角标溯源」做成消费级高频产品，倒逼传统搜索引擎全面 AI 化",
    "penaltyReasons": [
      "2025 年 8 月 Cloudflare 隔离荒岛域实锤抓包其伪装 macOS Chrome、轮换 IP/ASN 绕过 robots.txt 与 WAF（HN 1,315 赞），被移出认证白名单",
      "遭纽约时报、道琼斯、BBC 及 Reddit 等多家出版商与平台提起版权与反爬诉讼围剿"
    ],
    "summary": "实时引用搜索标杆，但遭 Cloudflare 1,315 赞报告实锤伪装 Chrome 绕过 robots.txt 并被多方起诉。",
    "data": "AI 答案引擎 Perplexity 凭借带出处角标的直给答案迅速走红，但在内容合规上遭到基础设施与媒体联合反击。2025 年 8 月 4 日，Cloudflare 发布深度调查称：在网站屏蔽 `PerplexityBot` 与 `Perplexity-User` 后，Perplexity 改用未声明抓取器伪装桌面 Chrome 并轮换未公开 IP 与 ASN 持续拉取页面，并在全新无外链且明确禁爬的隔离测试域复现成功，随即撤销其可信抓取认证（HN 1,315 赞、748 评）。Perplexity 在 X 强硬反驳称属用户按需触发抓取并指 Cloudflare 误算第三方流量（HN 56 赞），此后仍持续面对纽约时报、道琼斯、Reddit 等诉讼压力。",
    "quip": "荒岛测试站没外链还贴满禁入封条，它照样换套 Chrome 皮肤翻进去背课文。",
    "roast": "产品用着确实比塞满广告的传统搜索清爽，但干起爬虫来连互联网保安队长 Cloudflare 都看不下去，直接拉隔离荒岛域现场抓包挂黑板，HN 瞬间飙到 1,315 赞。被抓包后还硬嘴说那是「替用户按需点开看一眼」，问题是纽约时报和 Reddit 的律师函已经寄到门口了，拿别人家的付费稿件撑百亿估值，三十年 `robots.txt` 君子协定就这么被它亲手送进了博物馆。",
    "tags": [
      "引用搜索标杆",
      "Cloudflare实锤",
      "绕过robots.txt",
      "媒体诉讼"
    ],
    "relatedEntities": [
      "browser-use"
    ],
    "sources": [
      {
        "sourceType": "commentary",
        "label": "Cloudflare 官方调查 · Perplexity 隐身爬虫实锤 (2025-08-04)",
        "url": "https://blog.cloudflare.com/perplexity-is-using-stealth-undeclared-crawlers-to-evade-website-no-crawl-directives/"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · Cloudflare 挂名 Perplexity 隐身爬虫 (1315 pts / 748 cmts)",
        "url": "https://news.ycombinator.com/item?id=44785636"
      },
      {
        "sourceType": "x_pulse",
        "label": "X · @perplexity_ai 官方反击 Cloudflare 声明原帖",
        "url": "https://x.com/perplexity_ai/status/1952531537385456019"
      },
      {
        "sourceType": "official",
        "label": "Perplexity · 官方网站",
        "url": "https://www.perplexity.ai/"
      }
    ],
    "events": [
      [
        "2025-08-04",
        "Cloudflare 荒岛实锤抓包",
        "证实绕过 robots.txt 伪装 Chrome 抓取并取消认证，HN 1,315 赞。",
        {
          "sourceType": "commentary",
          "label": "Cloudflare Blog",
          "url": "https://blog.cloudflare.com/perplexity-is-using-stealth-undeclared-crawlers-to-evade-website-no-crawl-directives/"
        },
        {
          "category": "opensource",
          "isBoomerang": true
        }
      ],
      [
        "2025-08-05",
        "官号 X 硬刚称技术乌龙",
        "辩称用户触发实时浏览不算爬虫，未能扭转媒体与 Reddit 诉讼围剿。",
        {
          "sourceType": "x_pulse",
          "label": "@perplexity_ai 原帖",
          "url": "https://x.com/perplexity_ai/status/1952531537385456019"
        },
        {
          "category": "opensource",
          "isBoomerang": true
        }
      ]
    ],
    "danmakuSeeds": [
      "三十年 robots.txt 礼貌协定，被 Perplexity 一脚踢进历史书",
      "以后全网网站全员上指纹验证和验证码，得给它记头功",
      "搜索体验真顺手，就是白嫖媒体还不认账观感太差"
    ]
  },
  {
    "id": "vercel-v0",
    "name": "Vercel v0 & Web Guidelines",
    "short": "Vercel v0",
    "vendor": "Vercel",
    "aliases": "Vercel v0 AI SDK Web Interface Guidelines 前端生成",
    "entityType": "infra",
    "tier": "前端审美标杆 · AI 模板源头",
    "rankTier": "top",
    "baseScore": 86,
    "penalties": [
      3.2,
      2
    ],
    "baseReason": "定义「对话直出可部署 React/Tailwind/shadcn 界面」原型流，配套开源 vercel/ai SDK 与 Web Interface Guidelines 成为前端品味与反 AI 味重要参照",
    "penaltyReasons": [
      "无强自定义约束时产出高度趋同的 shadcn 黑白卡片模板，反倒成了全网「v0 味」千篇一律界面的源头",
      "深度绑定 Next.js 与 Vercel 部署生态，切出体系迁移后端复杂业务状态仍有摩擦"
    ],
    "summary": "开创对话生成可预览 React UI 与开源 AI SDK，一边输出前端品味指南，一边造出全网最脸熟的 shadcn 模板味。",
    "data": "Vercel 推出的生成式 UI 工具 v0 将自然语言直接编译为可实时渲染的 React / Tailwind / shadcn/ui 组件并一键部署，其开源基础设施 `vercel/ai`（AI SDK）已成为前端流式接入多模型事实标准，官方发布的《Web Interface Guidelines》（`vercel.com/design/guidelines`）亦被广泛用作反 AI 味 UI 检查基准。反面观察在于，大量低约束生成页面高度同质化，形成辨识度极高的「v0 卡片风」。",
    "quip": "全网一半长得一模一样的 shadcn 卡片站都怪它，偏偏人家官方指南又写得最懂高级克制。",
    "roast": "前端圈最分裂的品味制造机。一边靠 v0 把「一句话出 React 页面」做成全民玩具，顺带让全网长满长得像亲兄弟一样的黑白圆角卡片；另一边自家 Design Engineer 写的 Web Interface Guidelines 和 AI SDK 又是全行业最高水准。用来 10 分钟出可抛弃 HTML 交互原型极香，但想做出有辨识度的真产品，记得先换掉默认皮肤。",
    "tags": [
      "React直出原型",
      "AI-SDK标配",
      "Web设计指南",
      "shadcn模板味"
    ],
    "relatedEntities": [
      "cursor",
      "gemini-4"
    ],
    "sources": [
      {
        "sourceType": "official",
        "label": "Vercel · Web Interface Guidelines 官方前端设计准则",
        "url": "https://vercel.com/design/guidelines"
      },
      {
        "sourceType": "github",
        "label": "GitHub · vercel/ai (AI SDK) 官方开源仓库",
        "url": "https://github.com/vercel/ai"
      },
      {
        "sourceType": "github",
        "label": "GitHub · vercel-labs/web-interface-guidelines (1.39k Stars)",
        "url": "https://github.com/vercel-labs/web-interface-guidelines"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · Vercel Web Interface Guidelines 社区讨论",
        "url": "https://news.ycombinator.com/item?id=46097117"
      }
    ],
    "events": [
      [
        "2025-11-30",
        "开源 Web Interface Guidelines 反治 AI 味",
        "发布系统化前端交互细节规范，成为对抗通用模板味的重要标尺。",
        {
          "sourceType": "official",
          "label": "Vercel Guidelines",
          "url": "https://vercel.com/design/guidelines"
        },
        {
          "category": "opensource",
          "isBoomerang": false
        }
      ]
    ],
    "danmakuSeeds": [
      "十分钟出交互原型没人比它快，就是默认皮肤太容易和全网撞衫",
      "AI SDK 是真香，前端接流式输出省了一堆胶水代码",
      "一边量产 shadcn 模板，一边教大家怎么写高级界面，两头全占了"
    ]
  },
  {
    "id": "lmarena",
    "name": "LMArena（原 LMSYS Chatbot Arena）",
    "short": "LMArena",
    "vendor": "LMArena (原 LMSYS)",
    "aliases": "LMArena LMSYS Chatbot Arena Elo 盲测榜",
    "entityType": "infra",
    "tier": "众包盲测裁判 · 风格偏置博弈",
    "rankTier": "top",
    "baseScore": 86.5,
    "penalties": [
      4.5,
      2.5
    ],
    "baseReason": "开创大规模人类匿名双盲 A/B 投票 Elo 体系，引入风格控制分（Style Control）拆解字数与排版水分，长期是最具公信力的综合体感参照之一",
    "penaltyReasons": [
      "2025 年 4 月遭遇 Meta Llama 4 Maverick 特供表情包话痨版刷榜事件，暴露匿名实验版送测与公开版脱节漏洞",
      "众包短对话投票天然偏爱长答案、礼貌语气与视觉工整排版，难以真实反映长程多文件工程交付力"
    ],
    "summary": "开创匿名双盲 Elo 盲测标杆，但 2025 年遭 Llama 4 特供版钻空子后被迫收紧透明规则。",
    "data": "发源于 UC Berkeley LMSYS 组织的 LMArena 通过百万级真人匿名双盲对战计算模型 Elo 评分，并率先上线 Style Control 剥离篇幅与 Markdown 排版红利，打破静态基准刷题垄断。2025 年 4 月 Meta 提交高度定制的实验版 Llama 4 Maverick 拿下 1417 分而公开标准版跌至第 32 名后，LMArena 公开批评该做法违背预期并更新了送测版本披露与未改权重单测政策，但短轮聊天盲测本身仍无法替代仓库级工程验证。",
    "quip": "本来是最难刷分的真人盲测裁判，结果厂商发现多发几个表情包和长段落照样能骗赞。",
    "roast": "大模型圈最出圈的擂台裁判。静态题库被背穿之后，全行业一度把 LMArena 当成唯一真神，直到 2025 年被 Meta 用表情包话痨特供版狠狠上了一课，大家才清醒过来，真人盲测也会偏爱会夸人、会排版的嘴甜选手。好在 LMArena 反应够硬，直接公开打脸 Meta 并补上风格控制和版本透明规则。看综合聊天手感还靠谱，挑写代码主力千万别只看 Elo。",
    "tags": [
      "双盲Elo标杆",
      "StyleControl",
      "反特供版改规",
      "偏爱嘴甜长文"
    ],
    "relatedEntities": [
      "llama-4",
      "gemini-4",
      "grok-4",
      "mimo-v2-6"
    ],
    "sources": [
      {
        "sourceType": "benchmark",
        "label": "LMArena · 官方双盲 Elo 与 Style Control 榜单",
        "url": "https://lmarena.ai/"
      },
      {
        "sourceType": "commentary",
        "label": "The Verge · Meta Llama 4 特供版刷榜与 LMArena 官方回应",
        "url": "https://www.theverge.com/meta/645012/meta-llama-4-maverick-benchmarks-gaming"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · LMArena 刷榜风波与榜单公信力讨论 (347 pts)",
        "url": "https://news.ycombinator.com/item?id=43620452"
      }
    ],
    "events": [
      [
        "2025-04-08",
        "遭 Llama 4 实验版刷榜倒逼改规",
        "公开表态 Meta 做法违背送测预期，单测公开发布权重并收紧透明规范。",
        {
          "sourceType": "commentary",
          "label": "The Verge",
          "url": "https://www.theverge.com/meta/645012/meta-llama-4-maverick-benchmarks-gaming"
        },
        {
          "category": "opensource",
          "isBoomerang": true
        }
      ]
    ],
    "danmakuSeeds": [
      "不看 Style Control 直接看总榜，相当于只看谁字多谁爱发 emoji",
      "敢当面公开打脸 Meta 补规则，至少裁判腰杆子还算硬",
      "测聊天手感看它就行，测写代码还得上真实仓库跑单测"
    ]
  }
];
