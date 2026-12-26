export const harnesses = [
  {
    "id": "codex-cli",
    "name": "OpenAI Codex CLI（Codex Harness）",
    "short": "Codex CLI",
    "vendor": "OpenAI",
    "aliases": "OpenAI Codex CLI Harness 终端编程",
    "entityType": "harness",
    "tier": "终端施工队 · 开源重器",
    "rankTier": "hammer",
    "baseScore": 93,
    "penalties": [
      2.2,
      1.5
    ],
    "baseReason": "周活超 500 万、开源仓库 openai/codex 达 138,172 Stars，实测 25.8 小时扛下 78 会话 / 4,226 轮并发编码（缓存命中 97.85%），支持 --ephemeral 沙盒隔离与 JSON 确定性流",
    "penaltyReasons": [
      "Windows 端路径与本地版本滞后 Desktop 内置版时偶发新模型不可用，需手动对齐 PATH 至最新 CLI",
      "UI 与终端交互偏向硬核实用，对非工程用户上手不如桌面 IDE 直观"
    ],
    "summary": "500 万周活、13.8 万星开源 CLI。实测 25.8 小时扛 4,226 轮编码，缓存命中率 97.85%。",
    "data": "OpenAI 在 2026 年披露 Codex 生态周活超过 500 万，开源仓库 `openai/codex` 截至 2026 年 12 月 13 日达 138,172 Stars 且保持日更。2026-12-13 至 12-14 真实工程负载审计显示，`codex-cli 0.177.1` 在 25.8 小时内稳定承载 78 个并发会话、4,226 次计费轮次与 537.32M 总 Token，Prompt 缓存命中率高达 97.85%；在 42 次 XYEval 独立对照实验中，无状态沙盒运行平均耗时 83.1–84.8 秒、零崩溃，配 3 条款轻量护栏实现误导拦截 7/7 与正常完成 7/7。",
    "quip": "没有花里胡哨的界面，一天扛四千两百轮并发干活，缓存命中率干到 97.85%。",
    "roast": "最像包工头的开源终端脚手架。界面毫无审美可言，但真拉进代码仓干脏活累活，它能一口气扛下 78 个并发会话四千多轮还不崩，缓存命中率飙到 97.85%。支持无状态只读沙盒和 JSON 输出，拿来做自动化 CI 审查和并行 Worker 顺手得离谱。记住别把桌面端和命令行版本装岔了，对齐最新 CLI 版本直接起飞。",
    "tags": [
      "500万周活",
      "13.8万星开源",
      "97.85%缓存命中",
      "4226轮实测"
    ],
    "relatedEntities": [
      "gpt-6-3-astra",
      "gpt-6-2",
      "deepseek-v4-1-flash-1214",
      "mcp",
      "pure-agent",
      "swe-agent",
      "github-copilot"
    ],
    "sources": [
      {
        "sourceType": "official",
        "label": "OpenAI · Codex for knowledge work (500万周活)",
        "url": "https://openai.com/index/codex-for-knowledge-work/"
      },
      {
        "sourceType": "github",
        "label": "GitHub · openai/codex (138.1k Stars · 实时活跃)",
        "url": "https://github.com/openai/codex"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · SWE-bench Verified 审计与 Codex 评测转向 (343 pts)",
        "url": "https://news.ycombinator.com/item?id=47910388"
      },
      {
        "sourceType": "self_test",
        "label": "实测证据卡 · 4,226 轮 97.85% 缓存命中 + XYEval 42 跑",
        "url": "https://pixelieee.github.io/aifind/?view=dossier&entity=codex-cli"
      },
      {
        "sourceType": "github",
        "label": "GitHub · openai/codex#70477（用户报告 Codex CLI 拒绝无版权 MIDI/代码音乐请求）",
        "url": "https://github.com/openai/codex/issues/70477"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · Codex CLI 拒绝原创 MIDI/代码写曲讨论 (449 pts / 194 cmts)",
        "url": "https://news.ycombinator.com/item?id=51042083"
      }
    ],
    "events": [
      [
        "2026-02-23",
        "主动废止污染旧榜",
        "OpenAI 披露 SWE-bench Verified 59.4% 失败题含错误测试，转向更硬核端到端评测。",
        {
          "sourceType": "official",
          "label": "OpenAI 审计报告",
          "url": "https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/"
        },
        {
          "category": "agent",
          "isBoomerang": true
        }
      ],
      [
        "2026-12-14",
        "高并发长跑实测过关",
        "25.8 小时跑完 4,226 轮保持 97.85% 缓存命中率，切 6.3 后耐用度翻倍。",
        {
          "sourceType": "self_test",
          "label": "AIFind 实测卡",
          "url": "https://pixelieee.github.io/aifind/?view=dossier&entity=codex-cli"
        },
        {
          "category": "agent",
          "isBoomerang": false
        }
      ],
      [
        "2026-12-25",
        "用户报告拒绝无版权 MIDI/代码音乐请求",
        "12-24 至 12-25 用户在 openai/codex#70477（HN 449 分 / 194 评）报告 Codex CLI 拒绝无版权原创 MIDI、乐谱与代码写曲请求；同帖既有禁用 Sound 插件下仍复现拒答的报告，也有 12-25 恢复可用的反馈，具体成因尚待官方确认。",
        {
          "sourceType": "github",
          "label": "openai/codex#70477",
          "url": "https://github.com/openai/codex/issues/70477"
        },
        {
          "category": "boomerang",
          "isBoomerang": true
        }
      ]
    ],
    "danmakuSeeds": [
      "后端排雷和只读 PR 审查的第一主力，几乎不发疯",
      "97.85% 的缓存命中率太顶了，续跑同一会话比冷启省太多",
      "唯一坑点是 Windows 记得把 PATH 里的 codex.exe 升到和桌面端同步"
    ]
  },
  {
    "id": "antigravity",
    "name": "Google Antigravity",
    "short": "Antigravity",
    "vendor": "Google",
    "aliases": "Google Antigravity CLI 编排平台",
    "entityType": "harness",
    "tier": "超长续航 · 砍旧强推",
    "rankTier": "top",
    "baseScore": 88.5,
    "penalties": [
      4.2,
      2
    ],
    "baseReason": "原生承接 Gemini 4 Hydrogen/Neon 编排与多模态视觉工具链，实测 25.8 小时累计吞吐 594.22M 总 Token，重置后对齐窗 290.47M 仅耗 5% 周额度（每 1% 扛 58.09M）",
    "penaltyReasons": [
      "2026 年 5 月仅留 30 天过渡期即关停旧 Gemini CLI 强制迁移 Antigravity，重演 Google 砍产品惯性",
      "免费与 Pro 档在重度连续推理下存在 5 小时窗口限流与轮询静默盲窗"
    ],
    "summary": "实测每 1% 周额度扛 58M 总 Token，耐用度全场第一；但 30 天强杀旧 Gemini CLI 引发反感。",
    "data": "Google 于 2026 年 5 月 19 日宣布旧 Gemini CLI 将于 6 月 18 日停止工作并全面过渡至 Antigravity CLI（HN 406 赞、209 评），11 月 12 日进一步集成 Gemini 4 Hydrogen 与 Orchestrator 多任务编排（HN 509 赞）。订阅体系复用 Google AI 阶梯（免费档 / Plus / Pro / Ultra）。2026-12-14 实测日志显示，Antigravity 在 25.8 小时内完成 40 个活跃会话、2,712 次模型步与 594.22M 总 Token，缓存命中率 95.5%–95.8%，重置后 290.47M 总 Token 仅耗 5% 周额度，折算整周容量远超同类订阅工具。",
    "quip": "周额度耐用到像开了外挂，就是搬家前只给旧 CLI 留三十天遗产期。",
    "roast": "谷歌做基础设施的本事和砍旧产品的手速同样惊人。五月一纸通告给 Gemini CLI 判了 30 天缓刑，全员赶进 Antigravity，评论区一片熟悉的骂声。但真搬进来重度跑了一整天，数据直接让人闭嘴：40 个会话累计跑出 5.94 亿 Token，重置后对齐窗 2.9 亿 Token 仅掉 5% 周额度（每 1% 扛 58M），缓存命中率 95.8%，拿来做多模态统筹和审图，是目前市面上最不心疼额度的底座。",
    "tags": [
      "58M每1%额度",
      "强停旧CLI",
      "多模态主脑",
      "Orchestrator"
    ],
    "relatedEntities": [
      "gemini-4",
      "mcp",
      "browser-use"
    ],
    "sources": [
      {
        "sourceType": "official",
        "label": "Google Developers · Transitioning Gemini CLI to Antigravity (2026-05-19)",
        "url": "https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/"
      },
      {
        "sourceType": "official",
        "label": "Google Antigravity · Gemini 4 Hydrogen and Orchestrator (2026-11-12)",
        "url": "https://antigravity.google/blog/gemini-4-hydrogen-in-google-antigravity/"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · Gemini CLI 将于 6 月 18 日停服热议 (406 pts / 209 cmts)",
        "url": "https://news.ycombinator.com/item?id=48196867"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · Gemini 4 Hydrogen & Orchestrator (509 pts / 164 cmts)",
        "url": "https://news.ycombinator.com/item?id=50472260"
      },
      {
        "sourceType": "x_pulse",
        "label": "X · 开发者实测 Antigravity /swarm 极简共享日志架构",
        "url": "https://x.com/chasen_liao/status/2124424831211065438"
      },
      {
        "sourceType": "self_test",
        "label": "实测证据卡 · 594M Token 与每 1% 58M 耐用度审计",
        "url": "https://pixelieee.github.io/aifind/?view=dossier&entity=antigravity"
      }
    ],
    "events": [
      [
        "2026-05-19",
        "30 天闪电停服旧 Gemini CLI",
        "强推迁移 Antigravity CLI，触发开发者对产品稳定性的集体吐槽。",
        {
          "sourceType": "official",
          "label": "Google Dev Blog",
          "url": "https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/"
        },
        {
          "category": "agent",
          "isBoomerang": true
        }
      ],
      [
        "2026-11-12",
        "接入 Hydrogen 与 Orchestrator",
        "补齐长程编排能力，HN 获 509 赞。",
        {
          "sourceType": "official",
          "label": "Antigravity Blog",
          "url": "https://antigravity.google/blog/gemini-4-hydrogen-in-google-antigravity/"
        },
        {
          "category": "agent",
          "isBoomerang": false
        }
      ],
      [
        "2026-12-14",
        "实测耐用度全场登顶",
        "25.8 小时累计跑完 594.22M Token，重置后对齐窗 290.47M 仅耗 5% 周额度（每 1% 扛 58.09M）。",
        {
          "sourceType": "self_test",
          "label": "AIFind 实测卡",
          "url": "https://pixelieee.github.io/aifind/?view=dossier&entity=antigravity"
        },
        {
          "category": "agent",
          "isBoomerang": false
        }
      ]
    ],
    "danmakuSeeds": [
      "刚写熟 Gemini CLI 脚本就通知一个月停服，谷歌还是那个谷歌",
      "骂完搬过来一测周额度，290M Token 才掉 5%（每 1% 扛 58M），真香得很快",
      "拿来做多模态视觉审图和主脑拆任务太合适了"
    ]
  },
  {
    "id": "claude-code",
    "name": "Claude Code",
    "short": "Claude Code",
    "vendor": "Anthropic",
    "aliases": "Anthropic Claude Code 终端 Agent",
    "entityType": "harness",
    "tier": "终端王者 · 封壳狂魔",
    "rankTier": "hammer",
    "baseScore": 95,
    "penalties": [
      6,
      4,
      3.5
    ],
    "baseReason": "上线半年达成 10 亿美元年化收入并收购 Bun，GitHub 159,119 Stars，重新定义终端 Coding Agent 交互范式",
    "penaltyReasons": [
      "2026 年 1–4 月连续通过指纹拦截、更新法务条款与法律施压封堵 OpenCode/OpenClaw 等第三方壳，4 月被骂后又回调允许 CLI 复用",
      "2026 年 3 月底因 NPM 包遗留 source map 导致源码泄露（HN 2,095 赞），暴露发版门禁疏漏",
      "第三方抓包实测首轮读取用户提示前即发送 33k 隐藏系统与工具 Token（约为 OpenCode 5 倍）"
    ],
    "summary": "半年干出 10 亿美元与 15.9 万星；但 2026 年连环封堵第三方壳、NPM 漏源码、首轮预烧 33k Token。",
    "data": "Anthropic 终端编码工具 Claude Code 上线约六个月突破 10 亿美元年化收入并收购 Bun，GitHub 仓库 `anthropics/claude-code` 截至 2026-12-13 达 159,119 Stars。2026 年争议密集爆发：1 月拦截 OpenCode 订阅鉴权，2 月 19 日法务文档正式禁绝第三方复用订阅 OAuth（HN 655 赞），3 月 19 日法律施压致 OpenCode 合并 `PR #18186`（HN 483 赞），3 月 31 日又因 NPM 发布包遗留 `.map` 文件泄露源码引发 HN 2,095 赞热议；4 月 21 日则在社区压力下放行 OpenClaw 复用本地官方 CLI（HN 511 赞）。7 月 Systima 实测其首轮前置开销达 33,000 Token（OpenCode 仅 7,000 Token，HN 706 赞）。",
    "quip": "半年挣十亿是真本事，首轮先烧 3.3 万 Token 门票加 NPM 漏源码也是真戏剧。",
    "roast": "一行终端把半数 IDE 发布会干碎的行业大爹。但 2026 年这出连续剧精彩到编剧都不敢写，一月堵壳、二月改条款、三月刚给开源社区发律师函，月底自家发 NPM 包忘了清 source map 把源码直接送全网围观，四月封完 OpenClaw 又松口让走子进程。更扎心的是别人抓包一算，你还没开口提需求，它先吃掉 33k Token 当开胃菜，免费帮 OpenCode 打了一整年拉新广告。",
    "tags": [
      "半年十亿ARR",
      "封堵第三方壳",
      "NPM漏源码",
      "首轮33k开销"
    ],
    "relatedEntities": [
      "claude-5-6",
      "commontraces",
      "claude-fable-opus",
      "deepseek-v4-1-flash-1214",
      "opencode",
      "mcp",
      "pi-agent",
      "zed-ai",
      "github-copilot"
    ],
    "sources": [
      {
        "sourceType": "official",
        "label": "Anthropic · 收购 Bun 与 Claude Code $1B 里程碑",
        "url": "https://www.anthropic.com/news/anthropic-acquires-bun-as-claude-code-reaches-usd1b-milestone"
      },
      {
        "sourceType": "official",
        "label": "Anthropic · Legal and Compliance 第三方 OAuth 禁令",
        "url": "https://code.claude.com/docs/en/legal-and-compliance"
      },
      {
        "sourceType": "github",
        "label": "GitHub · anthropics/claude-code (159.1k Stars)",
        "url": "https://github.com/anthropics/claude-code"
      },
      {
        "sourceType": "x_pulse",
        "label": "X · Claude Code NPM source map 源码泄露首报 (HN 2095 pts)",
        "url": "https://x.com/Fried_rice/status/2038894956459290963"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · Claude Code 33k vs OpenCode 7k 隐藏开销 (706 pts)",
        "url": "https://news.ycombinator.com/item?id=48883275"
      },
      {
        "sourceType": "commentary",
        "label": "Systima · Claude Code vs OpenCode Token 抓包实测",
        "url": "https://systima.ai/blog/claude-code-vs-opencode-token-overhead"
      }
    ],
    "events": [
      [
        "2026-02-19",
        "法务条款全面禁第三方 OAuth",
        "明文封堵第三方客户端复用订阅鉴权，HN 爆至 655 赞。",
        {
          "sourceType": "official",
          "label": "Legal Docs",
          "url": "https://code.claude.com/docs/en/legal-and-compliance"
        },
        {
          "category": "agent",
          "isBoomerang": true
        }
      ],
      [
        "2026-03-31",
        "NPM source map 源码意外泄露",
        "发版未清理 map 文件导致源码公开流转，HN 飙至 2,095 赞。",
        {
          "sourceType": "x_pulse",
          "label": "X 首发披露",
          "url": "https://x.com/Fried_rice/status/2038894956459290963"
        },
        {
          "category": "agent",
          "isBoomerang": true
        }
      ],
      [
        "2026-04-21",
        "松口允许本地 CLI 子进程复用",
        "强硬封杀遭反弹后回调口径，HN 获 511 赞。",
        {
          "sourceType": "hn_reddit",
          "label": "HN #47844269",
          "url": "https://news.ycombinator.com/item?id=47844269"
        },
        {
          "category": "agent",
          "isBoomerang": true
        }
      ]
    ],
    "danmakuSeeds": [
      "刚发律师函警告开源社区，转头自己发 NPM 包把源码漏出来，喜剧拉满",
      "首轮 33k Token 门票太狠了，难怪 5 小时额度眨眼见底",
      "产品体验确实是行业标杆，运营脾气也是行业独一档"
    ]
  },
  {
    "id": "deepseek-harness",
    "name": "DeepSeek Harness（dsh）",
    "short": "DeepSeek Harness",
    "vendor": "DeepSeek",
    "aliases": "dsh DeepSeek Harness Cordis 插件化 Agent",
    "entityType": "harness",
    "tier": "万物皆插件 · 29万星怪兽",
    "rankTier": "hammer",
    "baseScore": 91.5,
    "penalties": [
      2.5,
      1.5
    ],
    "baseReason": "2026 年 8 月开源后 4 个月狂揽 294,260 Stars 与 37,001 Forks，基于 Cordis 架构连核心 Agent Loop 皆可热插拔替换，10 月同步推出跨平台桌面端",
    "penaltyReasons": [
      "公开原型仓（如 dsh-superagent）明确声明不同于内部生产实现，部分社区过度脑补为成熟商业套壳",
      "高度插件化生态早期规范仍在快速演进，第三方插件质量参差"
    ],
    "summary": "开源 4 个月狂飙 29.4 万星的插件化 Agent 底座，连核心循环都做成可替换插件。",
    "data": "DeepSeek 于 2026 年 8 月 13 日开源插件化 Agent 运行时 `deepseek-ai/deepseek-harness`（简称 `dsh`，HN 747 赞、313 评），10 月 2 日发布 macOS/Windows 桌面版（HN 417 赞）。截至 2026 年 12 月 13 日，GitHub 已累积 294,260 Stars、37,001 Forks。其核心基于 Cordis 元框架贯彻「Everything is a Plugin」理念，将模型、沙盒、存储、UI 乃至核心 `ReactLoopAgent` 均解耦为可替换插件，并通过追加式事件日志支持会话回放与分支恢复。",
    "quip": "四个月刷出 29 万颗星，把 Agent 脚手架拆成连大脑循环都能热插拔的乐高。",
    "roast": "别人做 Agent 框架还在写死三层继承，梁文锋直接把整个运行时拆成 Cordis 插件宇宙，连最底层的 ReAct 循环都是个可替换插件，四个月收割 29.4 万星把 GitHub 榜刷穿。唯一需要给看客浇点冷水的是，官方自己都写明白了公开原型不等于内部满血版，别把研究示范仓吹成一键取代全公司员工的科幻神器。",
    "tags": [
      "29.4万星",
      "万物皆插件",
      "可替换循环",
      "跨端桌面"
    ],
    "relatedEntities": [
      "deepseek-v4",
      "deepseek-v4-1-flash-1214",
      "mcp",
      "pi-agent",
      "opencode"
    ],
    "sources": [
      {
        "sourceType": "github",
        "label": "GitHub · deepseek-ai/deepseek-harness (294.2k Stars / 37k Forks)",
        "url": "https://github.com/deepseek-ai/deepseek-harness"
      },
      {
        "sourceType": "official",
        "label": "DeepSeek · DeepSeek Harness 官方网站与桌面版",
        "url": "https://www.deepseek.com/en/harness/"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · DeepSeek Harness 开发者预览 (747 pts / 313 cmts)",
        "url": "https://news.ycombinator.com/item?id=49285244"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · DeepSeek Harness Desktop 跨端发布 (417 pts)",
        "url": "https://news.ycombinator.com/item?id=49929489"
      }
    ],
    "events": [
      [
        "2026-08-13",
        "开源首发引爆插件化路线",
        "发布 dsh 开发者预览，四个月跃升至 29.4 万星。",
        {
          "sourceType": "github",
          "label": "deepseek-harness",
          "url": "https://github.com/deepseek-ai/deepseek-harness"
        },
        {
          "category": "agent",
          "isBoomerang": false
        }
      ],
      [
        "2026-10-02",
        "推出 macOS/Windows 桌面客户端",
        "把终端插件生态带给桌面日常用户，HN 获 417 赞。",
        {
          "sourceType": "official",
          "label": "DeepSeek Harness",
          "url": "https://www.deepseek.com/en/harness/"
        },
        {
          "category": "agent",
          "isBoomerang": false
        }
      ]
    ],
    "danmakuSeeds": [
      "四个月 29 万星，这增速放整个 GitHub 历史都排得上号",
      "把核心 Agent Loop 都做成插件，终于不用为了改两行逻辑 fork 整套框架",
      "社区插件开始井喷了，顺手记得看清权限别装野鸡包"
    ]
  },
  {
    "id": "opencode",
    "name": "OpenCode",
    "short": "OpenCode",
    "vendor": "Anomaly (原 SST)",
    "aliases": "OpenCode anomalyco sst BYOK 终端",
    "entityType": "harness",
    "tier": "BYOK 旗手 · 三天泄密",
    "rankTier": "hammer",
    "baseScore": 92,
    "penalties": [
      5.5,
      1.5
    ],
    "baseReason": "GitHub 飙至 232,730 Stars，支持 75+ 模型提供方自带密钥切换，首轮前置仅 7k Token（约为 Claude Code 五分之一），内置 LSP 与 Plan/Build 双模式",
    "penaltyReasons": [
      "2026 年 10 月 14 日发布 2.0 仅三天即遭黑客入侵导致用户凭据泄露（HN 977 赞），暴露高速商业化期的安全短板",
      "年初遭 Anthropic 技术拦截与法律施压被迫清理 PR #18186，订阅直连生态一度受挫"
    ],
    "summary": "23.2 万星 BYOK 开源终端龙头，首轮仅 7k Token；但 2.0 发版 72 小时即爆凭据泄露。",
    "data": "由原 SST / Anomaly 团队打造的开源终端 Agent `anomalyco/opencode` 截至 2026-12-13 已达 232,730 Stars。在 2026 年 3 月 19 日因 Anthropic 法律行动清理适配代码（`PR #18186`，HN 483 赞）次日即冲上 HN 1,274 赞热榜。7 月 Systima 抓包实测其首轮提示前置仅约 7,000 Token，显著低于 Claude Code 的 33,000 Token（HN 706 赞）。但 10 月 14 日推出 OpenCode 2.0（HN 890 赞）仅三天后，10 月 17 日官方 X 账号证实系统遭入侵致用户凭据外泄（HN 977 赞）。",
    "quip": "闭源大厂每封一次壳就帮它涨五万星，可惜 2.0 刚开香槟三天就被端了凭据。",
    "roast": "反单厂商锁定浪潮的最大赢家，23 万颗星硬生生被同行封号潮喂成了顶流。支持 75 家模型随便切、首轮只花 7k Token 门票、TUI 手感利落，程序员用脚投票投出来的真爱。结果 2.0 刚发版 72 小时官方自己在 X 上发通告说被黑客端了用户凭据，泼了一大盆冰水。开源冲得再快，云端凭据托管的安全审计也绝不能偷工减料。",
    "tags": [
      "23.2万星",
      "7k轻开销",
      "75+模型BYOK",
      "2.0三天泄密"
    ],
    "relatedEntities": [
      "claude-code",
      "openrouter",
      "deepseek-v4-1-flash-1214",
      "glm-5",
      "kimi-k3",
      "qwen-3",
      "deepseek-harness",
      "pi-agent",
      "hermes-agent",
      "zed-ai"
    ],
    "sources": [
      {
        "sourceType": "github",
        "label": "GitHub · anomalyco/opencode (232.7k Stars)",
        "url": "https://github.com/anomalyco/opencode"
      },
      {
        "sourceType": "official",
        "label": "Anomaly · OpenCode 2.0 发布日志 (2026-10-14)",
        "url": "https://anoma.ly/notes/opencode-2-0/"
      },
      {
        "sourceType": "x_pulse",
        "label": "X · @opencode 官方披露被黑致用户凭据泄露 (2026-10-17)",
        "url": "https://x.com/opencode/status/2111516673953935833"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · OpenCode 遭入侵凭据泄露热议 (977 pts / 185 cmts)",
        "url": "https://news.ycombinator.com/item?id=50133401"
      },
      {
        "sourceType": "commentary",
        "label": "Systima · OpenCode 7k vs Claude Code 33k 抓包实测",
        "url": "https://systima.ai/blog/claude-code-vs-opencode-token-overhead"
      }
    ],
    "events": [
      [
        "2026-03-19",
        "遭法务施压清理 PR #18186",
        "被迫移除 Claude 订阅适配，反推社区次日冲上 HN 1,274 赞。",
        {
          "sourceType": "github",
          "label": "PR #18186",
          "url": "https://github.com/anomalyco/opencode/pull/18186"
        },
        {
          "category": "agent",
          "isBoomerang": true
        }
      ],
      [
        "2026-10-14",
        "OpenCode 2.0 大版本发版",
        "重构跨端体验，HN 获 890 赞。",
        {
          "sourceType": "official",
          "label": "OpenCode 2.0",
          "url": "https://anoma.ly/notes/opencode-2-0/"
        },
        {
          "category": "agent",
          "isBoomerang": false
        }
      ],
      [
        "2026-10-17",
        "发版 72 小时凭据泄露事故",
        "官方证实被黑，HN 飙至 977 赞引发密钥轮换潮。",
        {
          "sourceType": "x_pulse",
          "label": "@opencode 通告",
          "url": "https://x.com/opencode/status/2111516673953935833"
        },
        {
          "category": "agent",
          "isBoomerang": true
        }
      ]
    ],
    "danmakuSeeds": [
      "Anthropic 应该找 OpenCode 收一笔 2026 年度最佳拉新广告费",
      "7k 对比 33k 的前置开销，跑长对话省下来的全是真金白银",
      "2.0 刚赞完三天就收到换密钥通知，以后凭据还是尽量只放本地"
    ]
  },
  {
    "id": "pi-agent",
    "name": "Pi Coding Agent",
    "short": "Pi",
    "vendor": "Earendil Works (原 badlogic)",
    "aliases": "Pi pi-mono earendil-works Mario Zechner Armin Ronacher",
    "entityType": "harness",
    "tier": "极简照妖镜 · 12.6万星",
    "rankTier": "top",
    "baseScore": 90,
    "penalties": [
      2.2,
      1.5
    ],
    "baseReason": "GitHub 飙至 126,948 Stars，极简无冗余抽象与超低 Token 税最能照出模型裸能力，原生支持无工具 JSON 批测与多提供方统一路由",
    "penaltyReasons": [
      "高度克制导致开箱即用图形化便利项较少，需要用户自行组合脚本与 Skill",
      "纯按量直连模型时缺乏订阅封顶保护，长程死循环需外配预算护栏"
    ],
    "summary": "12.6 万星极简终端脚手架，不加滤镜最能照出模型裸实力。实测无工具 JSON 批测零开销干扰。",
    "data": "由 Mario Zechner 与 Armin Ronacher 推动的极简终端编码框架 `earendil-works/pi`（原 `badlogic/pi-mono`）截至 2026-12-13 在 GitHub 达 126,948 Stars 且保持日更。它刻意拒绝堆叠厚重提示词与复杂子代理层，保留统一 LLM 适配层、可编程脚本与极低上下文损耗，在 X 开发者社区被广泛视作「最能测出底层模型真实裸能力的干净底座」。2026-12-13 双轮盲答实测中，通过 `pi -p --no-tools --no-session --mode json` 直连 `deepseek-v4-pro` 零报错完成两轮测试，完整回传精确输入输出 Token 计量。",
    "quip": "别人都在拼命给模型加戏，它把滤镜全扒光，谁在裸泳一眼看穿。",
    "roast": "如果你被某些臃肿工具开机先喂 3 万字系统说明书恶心坏了，Pi 就是最解气的瑞士军刀。12.6 万颗星不是靠花哨演示视频骗出来的，全靠克制到极致的架构，拿它挂 DeepSeek 或 OpenRouter 跑单轮批测和轻量编码，几乎零额外 Token 税。新手嫌它太素，老手用顺了就再也不想碰满屏弹窗的庞然大物。",
    "tags": [
      "12.6万星",
      "零滤镜极简",
      "统一路由",
      "批测利器"
    ],
    "relatedEntities": [
      "deepseek-v4",
      "openrouter",
      "opencode",
      "pure-agent",
      "claude-code",
      "deepseek-harness",
      "aider"
    ],
    "sources": [
      {
        "sourceType": "github",
        "label": "GitHub · earendil-works/pi (126.9k Stars · 原 badlogic/pi-mono)",
        "url": "https://github.com/earendil-works/pi"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · Pi: Another AI agent toolkit 社区讨论",
        "url": "https://news.ycombinator.com/item?id=47580883"
      },
      {
        "sourceType": "x_pulse",
        "label": "X · 开发者实测 Pi 最能照出模型真实裸能力",
        "url": "https://x.com/OnlyAICanDo/status/2129217608264110416"
      },
      {
        "sourceType": "self_test",
        "label": "实测证据卡 · Pi --no-tools JSON 模式双轮精确计量实测",
        "url": "https://pixelieee.github.io/aifind/?view=dossier&entity=pi-agent"
      }
    ],
    "events": [
      [
        "2026-03-30",
        "极简哲学在开发者圈爆红",
        "原 pi-mono 以去冗余设计引发终端流热议。",
        {
          "sourceType": "hn_reddit",
          "label": "HN #47580883",
          "url": "https://news.ycombinator.com/item?id=47580883"
        },
        {
          "category": "agent",
          "isBoomerang": false
        }
      ],
      [
        "2026-12-13",
        "迁移 earendil-works/pi 突破 12.6 万星",
        "成为极简 BYOK 与裸模型对比评测事实标杆。",
        {
          "sourceType": "github",
          "label": "GitHub pi",
          "url": "https://github.com/earendil-works/pi"
        },
        {
          "category": "agent",
          "isBoomerang": false
        }
      ]
    ],
    "danmakuSeeds": [
      "用 Pi 测模型就像用素颜相机拍照，谁真强谁注水藏不住",
      "Armin 和 Mario 出品，果然连多余抽象都懒得多写一行",
      "接 DeepSeek 跑批量纯文本工具链比臃肿框架舒服太多"
    ]
  },
  {
    "id": "cline",
    "name": "Cline（原 Claude Dev）",
    "short": "Cline",
    "vendor": "Cline",
    "aliases": "Cline Claude Dev VS Code 插件 终端",
    "entityType": "harness",
    "tier": "审批守门员 · 7.2万星",
    "rankTier": "top",
    "baseScore": 86.5,
    "penalties": [
      3,
      2
    ],
    "baseReason": "GitHub 72,220 Stars，首创并打透 Plan/Act 分离审批与检查点回滚工作流，全面支持 BYOK、OpenRouter、本地模型与 MCP，并已延伸至 CLI 终端模式",
    "penaltyReasons": [
      "重度自主循环全量透传大文件上下文时 API 费用飙升极快，缺乏内建低价订阅缓冲",
      "衍生分支（如 Roo Code）与纯终端新贵分流了大量原本核心用户"
    ],
    "summary": "7.2 万星老牌 BYOK 编码代理，把 Plan/Act 审批与检查点回滚做成行业常识。",
    "data": "作为最早在 VS Code 普及自主编辑与终端执行代理的开源项目，`cline/cline` 截至 2026-12-13 在 GitHub 累计 72,220 Stars 且保持每日活跃提交。其标志性的 Plan/Act 双态工作流、逐步文件/命令审批与 Git 级检查点回滚机制被后续大量工具效仿，同时全面对接 OpenRouter 与本地推理引擎并扩展出独立 CLI 模式。主要痛点在于纯 BYOK 长任务上下文增长较快、烧钱体感直接。",
    "quip": "教会全行业先 Plan 再 Act，就是自带密钥跑长任务时看账单跳得心跳加速。",
    "roast": "BYOK 编码插件里的老班长，7.2 万颗星全靠扎实审批和一键回滚攒出来的信任。不敢把仓库交给全自动黑盒乱改的工程师，拿 Cline 一步步批命令心里最踏实。唯一让人肉疼的是直连按量 API 跑大仓重构，上下文滚几轮后右上角实时计费表跳得比出租车计价器还欢。",
    "tags": [
      "7.2万星",
      "Plan/Act鼻祖",
      "BYOK全兼容",
      "实时账单跳表"
    ],
    "relatedEntities": [
      "roo-code",
      "openrouter",
      "mcp",
      "glm-5",
      "mistral-large-4"
    ],
    "sources": [
      {
        "sourceType": "github",
        "label": "GitHub · cline/cline (72.2k Stars · 日更活跃)",
        "url": "https://github.com/cline/cline"
      },
      {
        "sourceType": "official",
        "label": "Cline · 官方网站与 Plan/Act 文档",
        "url": "https://cline.bot/"
      },
      {
        "sourceType": "openrouter",
        "label": "OpenRouter · Cline 长期位居排行榜前列调用应用",
        "url": "https://openrouter.ai/rankings"
      }
    ],
    "events": [
      [
        "2024-10",
        "更名 Cline 奠定 Plan/Act 范式",
        "从单模型插件转向全厂商 BYOK 审批式编程代理。",
        {
          "sourceType": "github",
          "label": "cline/cline",
          "url": "https://github.com/cline/cline"
        },
        {
          "category": "agent",
          "isBoomerang": false
        }
      ],
      [
        "2026",
        "扩展 CLI 与看板模式应对终端潮",
        "在终端 Agent 挤压下补齐 CLI 入口，维持 7.2 万星活跃生态。",
        {
          "sourceType": "official",
          "label": "Cline 官网",
          "url": "https://cline.bot/"
        },
        {
          "category": "agent",
          "isBoomerang": false
        }
      ]
    ],
    "danmakuSeeds": [
      "右上角实时美元计价器是治好乱写 Prompt 最有效的药",
      "Plan 和 Act 分开审批确实让人安心，不用担心它顺手删库",
      "OpenRouter 榜单里的常青树，开源插件老大哥"
    ]
  },
  {
    "id": "roo-code",
    "name": "Roo Code",
    "short": "Roo Code",
    "vendor": "Roo Code",
    "aliases": "Roo Code Roo Cline VS Code 多角色",
    "entityType": "harness",
    "tier": "多角色分支 · 极客改装版",
    "rankTier": "solid",
    "baseScore": 83,
    "penalties": [
      3.2,
      2
    ],
    "baseReason": "从 Cline 分叉演进出自定义角色模式（Architect/Code/Debug/Orchestrator）与高频迭代节奏，在 OpenRouter 调用榜长期占据头部份额",
    "penaltyReasons": [
      "设置项与自定义模式繁多，配置心智负担高于轻量终端工具",
      "与上游 Cline 同质化竞争明显，同样受限于纯按量上下文通胀"
    ],
    "summary": "把单插件拆出 Architect/Code/Debug 多角色的极客分支，长期稳居 OpenRouter 调用前排。",
    "data": "Roo Code（`RooCodeInc/Roo-Code`）从 Cline 分叉起步，通过内置 Architect、Code、Debug 与自定义模式切换、多模型分角色路由以及灵活的自动审批规则迅速积累重度玩家，在 OpenRouter 公共应用调用榜单长期名列前茅。与 Cline 一样支持全模型 BYOK 与 MCP，但在极简终端派兴起后，其偏重配置的编辑器侧边栏形态面临分流。",
    "quip": "嫌 Cline 不够折腾的人，全跑来给每个模式单配一套提示词和模型。",
    "roast": "Cline 的硬核改装车版本。架构设计挂顶配推理模型、写单测切便宜快模型、排错再换一个角色，把多模型分工玩进了一个侧边栏插件里，难怪常年霸着 OpenRouter 排行榜前排。缺点也和改装车一样，面板里的开关多到像飞机驾驶舱，新手光配好一套顺手配置就够喝一壶。",
    "tags": [
      "多角色路由",
      "OpenRouter常客",
      "Cline衍生",
      "重度可配"
    ],
    "relatedEntities": [
      "cline",
      "openrouter",
      "mcp"
    ],
    "sources": [
      {
        "sourceType": "github",
        "label": "GitHub · RooCodeInc/Roo-Code 官方开源仓库",
        "url": "https://github.com/RooCodeInc/Roo-Code"
      },
      {
        "sourceType": "official",
        "label": "Roo Code · 官方文档与多模式说明",
        "url": "https://docs.roocode.com/"
      },
      {
        "sourceType": "openrouter",
        "label": "OpenRouter · 排行榜头部调用客户端",
        "url": "https://openrouter.ai/rankings"
      }
    ],
    "events": [
      [
        "2025",
        "从 Cline 分叉主打多角色路由",
        "引入 Architect/Code/Debug 分模型协同，跃升 OpenRouter 高频客户端。",
        {
          "sourceType": "github",
          "label": "Roo-Code",
          "url": "https://github.com/RooCodeInc/Roo-Code"
        },
        {
          "category": "agent",
          "isBoomerang": false
        }
      ]
    ],
    "danmakuSeeds": [
      "Architect 挂贵模型、干杂活挂便宜模型，确实省钱",
      "设置项太丰富，有时候配工具花的时间比写代码还长",
      "和 Cline 就像一对天天互相抄作业的双胞胎"
    ]
  },
  {
    "id": "aider",
    "name": "Aider",
    "short": "Aider",
    "vendor": "Aider AI (Paul Gauthier)",
    "aliases": "Aider Git Pair Programming Polyglot 榜单",
    "entityType": "harness",
    "tier": "终端祖师爷 · 评测标尺",
    "rankTier": "top",
    "baseScore": 87.5,
    "penalties": [
      3,
      2
    ],
    "baseReason": "开创终端 Git 自动提交结对编程与 Repo Map 静态符号图谱范式，其 Polyglot 编码基准长期成为全行业核验新模型编程实力的标配尺子",
    "penaltyReasons": [
      "偏重单轮显式加文件结对模式，在全自主长程探索与多 Agent 编排浪潮中被新一代终端抢走部分风头",
      "大型仓库若不精细挑选上下文文件，仍需人工介入把控编辑范围"
    ],
    "summary": "终端结对编程与 Repo Map 祖师爷，一手打造的 Polyglot 基准至今是全网核查模型的硬尺子。",
    "data": "Paul Gauthier 开发的 `Aider-AI/aider` 率先将 Tree-sitter Repo Map、Diff 补丁格式优化与自动 Git Commit 结合进命令行编程，并公开维护跨多语言的 Aider Polyglot 编码基准（aider.chat），成为开源社区最早不靠厂商公关就能横向拉通各大模型代码能力的公开标尺之一（2024 年 4 月实测揭露 GPT-4 Turbo 退步登 HN 164 赞）。在新一代自主循环终端普及后，Aider 依旧是可控结对与低 Token 损耗的代表。",
    "quip": "还没流行自主 Agent 时它就在终端里帮你自动 git commit 了，Polyglot 榜比厂商海报可信十倍。",
    "roast": "终端编程派的活化石兼教父。今天满大街都在吹的 Repo Map、按 Diff 精准落盘、自动提交回滚，Aider 早就跑通了，还顺手维护了一张全网公认含金量极高的 Polyglot 代码榜。虽然现在年轻人多半去玩全自动跑半小时的新终端了，但凡你想要完全掌控改动范围、不想模型背着你满仓库瞎翻，Aider 依然是最省心也最省钱的老搭档。",
    "tags": [
      "RepoMap鼻祖",
      "Polyglot硬榜",
      "Git结对",
      "低损耗可控"
    ],
    "relatedEntities": [
      "qwen-3",
      "deepseek-v4",
      "openrouter",
      "pi-agent"
    ],
    "sources": [
      {
        "sourceType": "github",
        "label": "GitHub · Aider-AI/aider 官方开源仓",
        "url": "https://github.com/Aider-AI/aider"
      },
      {
        "sourceType": "benchmark",
        "label": "Aider · Polyglot LLM Coding Leaderboard 公开基准",
        "url": "https://aider.chat/docs/leaderboards/"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · Aider 实测拆穿模型代码退步 (164 pts / 122 cmts)",
        "url": "https://news.ycombinator.com/item?id=39985596"
      }
    ],
    "events": [
      [
        "2024-04-09",
        "Polyglot 基准立威",
        "用公开可复现代码评测直接戳穿闭源升级退步，登 HN 164 赞。",
        {
          "sourceType": "hn_reddit",
          "label": "HN #39985596",
          "url": "https://news.ycombinator.com/item?id=39985596"
        },
        {
          "category": "agent",
          "isBoomerang": false
        }
      ]
    ],
    "danmakuSeeds": [
      "每次出新模型先看 Aider Polyglot 榜，比看发布会柱状图管用",
      "Repo Map 思路太超前，后面一堆百万星工具都在用类似套路",
      "小步精准改代码依然无敌，就是得自己挑文件"
    ]
  },
  {
    "id": "devin",
    "name": "Devin",
    "short": "Devin",
    "vendor": "Cognition AI",
    "aliases": "Cognition Devin AI 软件工程师 ACU",
    "entityType": "harness",
    "tier": "天价退守 · $500砍$20",
    "rankTier": "watch",
    "baseScore": 79,
    "penalties": [
      9.5,
      4.5
    ],
    "baseReason": "率先把「异步云端沙盒 + Slack 派单 + 独立浏览器/终端」做成完整自主编码产品形态，2.0 转型后补齐交互式规划与 Devin Wiki 代码检索",
    "penaltyReasons": [
      "2025 年 1 月 Answer.AI 一个月真实工程实测 20 项任务仅成功 3 项、失败 14 项（成功率约 15%），戳破全自动替代程序员神话",
      "最初定价 500 美元/月企业黑盒与实际交付落差过大，三个月后被迫推出 20 美元档位并借收购 Windsurf 补齐人机协作短板"
    ],
    "summary": "从 $500/月「首位 AI 程序员」起步，被 Answer.AI 测出 3/20 成功率后砍价至 $20 并改走人机协作。",
    "data": "Cognition AI 于 2024 年 3 月以「首位 AI 软件工程师」引爆全网（HN 530 赞），12 月以月付 500 美元公开发售。2025 年 1 月 8 日，独立实验室 Answer.AI 发布一个月真实项目评测：20 余项真实工程任务中仅 3 项成功、3 项存疑、14 项失败，常在死胡同耗费数日（HN 285 赞、187 评）。2025 年 4 月 3 日，Cognition 发布 Devin 2.0，将起步价压至 20 美元/月（按 ACU 计费）并转向人机协同云端 IDE，7 月进一步接盘 Windsurf 剩余资产补强桌面交互。",
    "quip": "五百刀一个月测出 3/20，三个月后乖乖砍成二十刀，顺手买了 Windsurf 补交互。",
    "roast": "AI 编程史上从天上掉回地面的教科书案例。首秀视频把半个硅谷吓得睡不着觉，挂出 500 美元月费摆足架子，结果 Answer.AI 真拿去干了一个月实活，20 道题做成 3 道、翻车 14 道，经常在死胡同里倔强加班一整天。好在 Cognition 认错和调头极快，四月砍价到 20 刀推人机协作，七月又火速接盘 Windsurf 壳子，算是把吹过的牛重新按回工程现实里。",
    "tags": [
      "3/20实测",
      "$500砍$20",
      "异步云沙盒",
      "收购Windsurf"
    ],
    "relatedEntities": [
      "windsurf",
      "openhands",
      "swe-agent"
    ],
    "sources": [
      {
        "sourceType": "benchmark",
        "label": "Answer.AI · Thoughts on a month with Devin (3/20 实测)",
        "url": "https://www.answer.ai/posts/2025-01-08-devin.html"
      },
      {
        "sourceType": "official",
        "label": "Cognition · Devin 2.0 发布与 $20 定价 (2025-04-03)",
        "url": "https://cognition.ai/blog/devin-2"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · Answer.AI 实测 Devin 翻车讨论 (285 pts / 187 cmts)",
        "url": "https://news.ycombinator.com/item?id=42734681"
      },
      {
        "sourceType": "commentary",
        "label": "TechCrunch · 收购三周后 Cognition 劝退原 Windsurf 员工",
        "url": "https://techcrunch.com/2025/08/05/three-weeks-after-acquiring-windsurf-cognition-offers-staff-the-exit-door/"
      }
    ],
    "events": [
      [
        "2024-12-10",
        "$500/月公开发售",
        "瞄准企业市场推出高价异步自主软件工程师。",
        {
          "sourceType": "official",
          "label": "Cognition GA 公告",
          "url": "https://www.cognition.ai/blog/devin-generally-available"
        },
        {
          "category": "agent",
          "isBoomerang": false
        }
      ],
      [
        "2025-01-08",
        "Answer.AI 实测 3/20 戳破神话",
        "真实项目 14 项彻底失败，暴露长程死循环短板。",
        {
          "sourceType": "benchmark",
          "label": "Answer.AI 评测",
          "url": "https://www.answer.ai/posts/2025-01-08-devin.html"
        },
        {
          "category": "agent",
          "isBoomerang": true
        }
      ],
      [
        "2025-04-03",
        "Devin 2.0 降价至 $20/月",
        "放下全自动黑盒身段，转向交互规划与低价入口。",
        {
          "sourceType": "official",
          "label": "Devin 2.0 公告",
          "url": "https://cognition.ai/blog/devin-2"
        },
        {
          "category": "agent",
          "isBoomerang": true
        }
      ]
    ],
    "danmakuSeeds": [
      "500 刀一个月请了个爱在死胡同里加班三天的实习生",
      "砍到 20 刀配 Devin Wiki 查旧代码库反而实用多了",
      "演示视频有多炸，Answer.AI 那篇月度实测就有多扎心"
    ]
  },
  {
    "id": "hermes-agent",
    "name": "Hermes Agent",
    "short": "Hermes Agent",
    "vendor": "Nous Research",
    "aliases": "NousResearch Hermes Agent 开源多模型",
    "entityType": "harness",
    "tier": "开源极客 · 多通道网关",
    "rankTier": "solid",
    "baseScore": 82,
    "penalties": [
      2.8,
      2
    ],
    "baseReason": "Nous Research 维护的开源通用 Agent 运行时，支持从 OpenClaw 平滑迁移（HN 122 赞）、灵活插件目录与多端消息接入，社区贡献活跃",
    "penaltyReasons": [
      "插件生态良莠不齐且部分社区工具含高权限本地守护进程，企业级隔离审计门槛高",
      "与 OpenCode/Pi 相比在纯粹代码工程打磨与大仓性能基准上曝光仍偏少"
    ],
    "summary": "Nous Research 开源通用 Agent 底座，提供 OpenClaw 迁移指南与可扩展插件目录。",
    "data": "由开源研究机构 Nous Research 维护的 `NousResearch/hermes-agent` 定位跨渠道自主 Agent 底座，支持自定义工具插件目录、持久化会话与多模型网关。2026 年 6 月 18 日官方发布的《Migrate from OpenClaw》迁移指南登上 HN 122 赞、105 评，承接了大量寻求开源自主运行时替代方案的开发者流量。其开放插件体系降低了扩展门槛，但也要求部署方对第三方插件权限披露做严格审核。",
    "quip": "承接 OpenClaw 迁徙潮的开源接盘侠，插件花样多，装之前记得先看权限声明。",
    "roast": "Nous Research 出品的开源瑞士军刀，趁着商业订阅封杀 OpenClaw 的东风，顺手递出一份迁移指南直接收割一波关注。插件目录生态活络，什么远程消息和本地工具都能往里挂，但开源集市的通病也全在，第三方插件权限声明得一行行瞪大眼看清楚，别为了图省事把本地目录敞开门。",
    "tags": [
      "NousResearch",
      "OpenClaw迁移",
      "插件目录",
      "开源运行时"
    ],
    "relatedEntities": [
      "openrouter",
      "mcp",
      "opencode"
    ],
    "sources": [
      {
        "sourceType": "github",
        "label": "GitHub · NousResearch/hermes-agent 官方开源仓",
        "url": "https://github.com/NousResearch/hermes-agent"
      },
      {
        "sourceType": "official",
        "label": "Nous Research · Migrate from OpenClaw 官方迁移文档",
        "url": "https://hermes-agent.nousresearch.com/docs/guides/migrate-from-openclaw"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · Hermes Agent 承接 OpenClaw 迁移讨论 (122 pts / 105 cmts)",
        "url": "https://news.ycombinator.com/item?id=48586005"
      }
    ],
    "events": [
      [
        "2026-06-18",
        "借 OpenClaw 迁移指南出圈",
        "面向寻求自主运行时的开发者放出平滑迁移路径，登 HN 122 赞。",
        {
          "sourceType": "official",
          "label": "Hermes 迁移文档",
          "url": "https://hermes-agent.nousresearch.com/docs/guides/migrate-from-openclaw"
        },
        {
          "category": "agent",
          "isBoomerang": false
        }
      ]
    ],
    "danmakuSeeds": [
      "大厂一封号，开源自主运行时立马迎来一波移民潮",
      "插件生态好玩，装第三方插件前务必看清是否开本地监听端口",
      "Nous Research 的开源味道一直挺纯"
    ]
  },
  {
    "id": "pure-agent",
    "name": "Pure Agent",
    "short": "Pure Agent",
    "vendor": "pixelieee (开源)",
    "aliases": "Pure Agent pixelieee 极简 SDK Harness",
    "entityType": "harness",
    "tier": "极简内核 · 实证演进",
    "rankTier": "solid",
    "baseScore": 83.5,
    "penalties": [
      3,
      2
    ],
    "baseReason": "极简分层设计（ai / core / tui / code），严格区分实时运行与离线回放、权限审批与 JSON Schema 校验，实测核心包 176/176 单测与跨平台 CI 12/12 绿灯",
    "penaltyReasons": [
      "仍处于高速迭代演进期，外部生态插件数量与社区知名度尚处于冷启动积累阶段",
      "在压缩回放与并发交互边界持续暴露并修复深层细节（如 #151、#159、#161）"
    ],
    "summary": "极简分层开源 Agent SDK 与 CLI。实测 core 176/176 单测、跨平台 CI 12/12 绿灯。",
    "data": "开源项目 `pixelieee/pure-agent` 采用 `packages/ai`、`packages/core`、`packages/tui`、`packages/code` 四层极简拆分，强调可回放事件日志、显式审批边界、结构化输出校验与零臃肿依赖。2026-12-14 实测主干最新基线两项定向修复（PR `#159` 修复压缩回放切点重定位、PR `#161` 修复 `--json` 最终落盘 `sessionId`），`packages/core` 176/176 与 `packages/code` 定向 46/46 单测全绿，GitHub Actions 跨平台矩阵（Ubuntu Node 20/22 + Windows Node 22）12/12 通过。",
    "quip": "把 Agent 内核拆得像教科书一样干净，连压缩回放下标偏差都配了定向回归单测。",
    "roast": "反臃肿派的新生代开源内核。不急着往里塞五十个花哨插件，先把事件日志回放、权限边界和 JSON 契约这几根骨头打牢。实测拉进跨平台 CI 与全量单测，176 个核心单测全绿、改几十行状态机代码也要查透别名污染，工程洁癖拉满。目前还是小而美的早期阶段，生态插件和社区声量得靠持续开源交付慢慢攒。",
    "tags": [
      "极简四层SDK",
      "176单测全绿",
      "CI12/12通过",
      "可回放日志"
    ],
    "relatedEntities": [
      "pi-agent",
      "codex-cli",
      "mcp",
      "browser-use"
    ],
    "sources": [
      {
        "sourceType": "official",
        "label": "Pure Agent · 技术研究系列与公开文档站",
        "url": "https://pixelieee.github.io/"
      },
      {
        "sourceType": "github",
        "label": "GitHub · pixelieee/pure-agent 开源主仓",
        "url": "https://github.com/pixelieee/pure-agent"
      },
      {
        "sourceType": "github",
        "label": "GitHub · PR #159 压缩回放切点修复与 CI 绿灯记录",
        "url": "https://github.com/pixelieee/pure-agent/pull/159"
      },
      {
        "sourceType": "self_test",
        "label": "实测证据卡 · Core 176/176 + 跨平台 CI 12/12 实测",
        "url": "https://pixelieee.github.io/aifind/?view=dossier&entity=pure-agent"
      }
    ],
    "events": [
      [
        "2026-12-14",
        "压缩回放与 JSON 契约双 PR 全绿",
        "PR #159 与 #161 完成压缩回放与会话落盘修复，跨平台 CI 12 项检查全绿通过。",
        {
          "sourceType": "github",
          "label": "PR #159",
          "url": "https://github.com/pixelieee/pure-agent/pull/159"
        },
        {
          "category": "agent",
          "isBoomerang": false
        }
      ]
    ],
    "danmakuSeeds": [
      "把 ai/core/tui/code 拆得干干净净，读源码比读某大厂脚手架省心十倍",
      "连压缩回放切点这种隐蔽状态机 Bug 都配回归单测，挺讲究",
      "内核够扎实，接下来就看真实长程任务和插件生态能不能跑起来"
    ]
  },
  {
    "id": "swe-agent",
    "name": "SWE-agent（普林斯顿开源）",
    "short": "SWE-agent",
    "vendor": "Princeton NLP",
    "aliases": "SWE-agent mini-SWE-agent Princeton ACI",
    "entityType": "harness",
    "tier": "学术开山 · ACI 奠基",
    "rankTier": "top",
    "baseScore": 86,
    "penalties": [
      2.5,
      2
    ],
    "baseReason": "开创 Agent-Computer Interface（ACI）设计理念并开源 SWE-agent 与轻量 mini-SWE-agent，与 SWE-bench 共同定义自动修仓库评测范式（HN 307 赞）",
    "penaltyReasons": [
      "偏重离线容器基准跑分与学术研究脚手架，日常交互式开发体验不如生产级 CLI/IDE",
      "早期基于 SWE-bench Verified 的刷分竞赛出现严重测试污染，逼迫行业转向新基准"
    ],
    "summary": "提出 ACI 理念并开源 SWE-agent，一手把「自动修 GitHub Issue」推成全行业主赛道。",
    "data": "普林斯顿 NLP 团队于 2024 年 4 月开源 `SWE-agent/SWE-agent`（原 `princeton-nlp/SWE-agent`，HN 307 赞、143 评），首次提出面向语言模型定制文件浏览、搜索与编辑护栏的 Agent-Computer Interface（ACI）概念，并与 SWE-bench 评测体系共同确立仓库级软件工程评测基准；后续进一步推出极简百行级 `mini-SWE-agent` 供学术复现与 RL 训练对接。",
    "quip": "给全行业立下自动修 Issue 的标尺，后来大家把尺子刷弯了才发现起点还是它最纯粹。",
    "roast": "Coding Agent 学术派的开山鼻祖。今天所有商业 CLI 里那种带行号查看、防语法报错回滚的编辑工具，源头都能追溯到它提出的 ACI 理念。虽然日常干活大家早换成了商业终端和编辑器，但凡搞评测、跑开源消融实验或者训代码 RL，SWE-agent 和 mini-SWE-agent 依然是绕不开的基准标配。",
    "tags": [
      "ACI奠基",
      "普林斯顿开源",
      "SWE-bench搭档",
      "学术标配"
    ],
    "relatedEntities": [
      "openhands",
      "devin",
      "codex-cli"
    ],
    "sources": [
      {
        "sourceType": "github",
        "label": "GitHub · SWE-agent/SWE-agent 官方开源仓",
        "url": "https://github.com/SWE-agent/SWE-agent"
      },
      {
        "sourceType": "benchmark",
        "label": "SWE-bench · 仓库级自动修复公开排行榜",
        "url": "https://www.swebench.com/"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · 普林斯顿开源 SWE-agent 首发热议 (307 pts / 143 cmts)",
        "url": "https://news.ycombinator.com/item?id=39907468"
      }
    ],
    "events": [
      [
        "2024-04-02",
        "开源发布奠定 ACI 范式",
        "首次开源可复现 GitHub Issue 自动修复脚手架，HN 获 307 赞。",
        {
          "sourceType": "hn_reddit",
          "label": "HN #39907468",
          "url": "https://news.ycombinator.com/item?id=39907468"
        },
        {
          "category": "agent",
          "isBoomerang": false
        }
      ],
      [
        "2026-02-23",
        "配套旧榜遭污染退场",
        "OpenAI 宣布弃用 SWE-bench Verified，倒逼评测脚手架转向防污染新基准。",
        {
          "sourceType": "official",
          "label": "OpenAI 审计",
          "url": "https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/"
        },
        {
          "category": "agent",
          "isBoomerang": true
        }
      ]
    ],
    "danmakuSeeds": [
      "ACI 这篇论文值得每个做 Coding Agent 的人精读一遍",
      "mini-SWE-agent 几百行就能跑出惊人成绩，把一堆复杂框架衬得像多余包装",
      "发论文跑基线绕不开的常客"
    ]
  },
  {
    "id": "openhands",
    "name": "OpenHands（原 OpenDevin）",
    "short": "OpenHands",
    "vendor": "All Hands AI",
    "aliases": "OpenHands OpenDevin 开源沙盒 Agent",
    "entityType": "harness",
    "tier": "开源沙盒底座",
    "rankTier": "top",
    "baseScore": 86,
    "penalties": [
      2.8,
      1.8
    ],
    "baseReason": "最早把 Docker 沙盒、终端、浏览器、多 Agent 协作与标准化评测统一进同一开源平台，成为 Devin 最具影响力的开源对照底座",
    "penaltyReasons": [
      "容器化本地启动与资源开销明显重于纯轻量终端 CLI，轻量修小 Bug 显得杀鸡用牛刀",
      "多模型与长轨迹下的成本控制高度依赖用户自行限额"
    ],
    "summary": "开源沙盒编程 Agent 公共底座，把容器、终端、浏览器与评测放进同一可复现平台。",
    "data": "由社区发起并由 All Hands AI 持续维护的 `All-Hands-AI/OpenHands`（原 OpenDevin）构建了完整的容器化软件工程 Agent 平台，统一提供终端执行、无头浏览器、代码编辑、多 Agent 委托与 SWE-bench / 多基准一键评测管线，是开源模型厂商（如 GLM、Qwen、Devstral 等）验证真实仓库工程能力最常用的公共脚手架之一。",
    "quip": "开源版 Devin 没停留在蹭热点，真熬成了全行业评测和沙盒执行的公共底座。",
    "roast": "当年借着 OpenDevin 名字蹭热度起家，全网以为又是一阵风，结果人家踏踏实实把容器沙盒、浏览器和评测脚手架熬成了开源硬通货。现在各大开源模型发新版想证明自己能修真仓库，十家有八家都拿 OpenHands 跑成绩单。日常修两行代码用它略重，但跑批量隔离任务和开源基准复现，它稳得很。",
    "tags": [
      "Docker沙盒",
      "开源Devin演进",
      "评测公共底座",
      "多模型兼容"
    ],
    "relatedEntities": [
      "devin",
      "swe-agent",
      "mistral-large-4",
      "openrouter"
    ],
    "sources": [
      {
        "sourceType": "github",
        "label": "GitHub · All-Hands-AI/OpenHands 官方开源仓",
        "url": "https://github.com/All-Hands-AI/OpenHands"
      },
      {
        "sourceType": "official",
        "label": "OpenHands · 官方文档与评测脚手架",
        "url": "https://docs.all-hands.dev/"
      },
      {
        "sourceType": "benchmark",
        "label": "SWE-bench · OpenHands 多模型公开提交成绩",
        "url": "https://www.swebench.com/"
      }
    ],
    "events": [
      [
        "2024-09",
        "更名 OpenHands 走出模仿期",
        "确立独立开源容器沙盒与软件工程评测平台定位。",
        {
          "sourceType": "github",
          "label": "All-Hands-AI/OpenHands",
          "url": "https://github.com/All-Hands-AI/OpenHands"
        },
        {
          "category": "agent",
          "isBoomerang": false
        }
      ]
    ],
    "danmakuSeeds": [
      "名字从蹭 Devin 改过来之后，反而成了最稳的开源底座",
      "跑批量隔离仓库评测必备，就是本地起 Docker 略吃内存",
      "国产开源模型发榜刷 SWE-bench 时几乎都在用它的脚手架"
    ]
  }
];
