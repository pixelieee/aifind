export const ides = [
  {
    "id": "cursor",
    "name": "Cursor",
    "short": "Cursor",
    "vendor": "Anysphere",
    "aliases": "Cursor IDE Ultra Composer 2.5 Auto Anysphere",
    "entityType": "ide",
    "tier": "十亿龙头 · 额度盲盒",
    "rankTier": "hammer",
    "baseScore": 92,
    "penalties": [
      5.2,
      4.8,
      3.6
    ],
    "baseReason": "2025-11 披露年化收入超 10 亿美元、数百万开发者日常付费，Tab 补全与自研 Auto / Composer 2.5 Fast 速度手感位居第一梯队",
    "penaltyReasons": [
      "2025 年 6 月定价改版引发大量意外超额扣费，CEO 被迫发文公开道歉并退还三周账单",
      "2026-12-13 实测 Ultra 套餐 31 个非 Claude 模型中 27 个第三方顶配被周额度拦截，且本地常规日志不记录 Token 明细",
      "默认挂载 8 个未登录云端远程 MCP 导致 CLI 冷启动白耗 23,958 毫秒，总 Wall 耗时翻倍"
    ],
    "summary": "年化超 10 亿美元 IDE 龙头。实测 Ultra 套餐 27/31 第三方模型遭周额度墙拦截，反倒是 Auto 拿 9/9 满分。",
    "data": "Anysphere 旗下 AI 编辑器 Cursor 于 2025 年 11 月披露年化收入突破 10 亿美元，2025 年 6 月上线月付 200 美元 Ultra 套餐；7 月 4 日 CEO Michael Truell 发文就 6 月计费沟通混乱致歉并退还意外超额账单（HN 84 赞）。2026 年 3 月社区质疑 Composer 2 基于 Kimi K2.5 微调（HN 276 赞），5 月推出 Composer 2.5 回暖（HN 290 赞）。2026-12-13 实测显示：Ultra 账号对 31 个非 Claude 模型探活时 27 个第三方顶配（含 GPT-6.3/Gemini 4/GLM/Kimi/DeepSeek）全遭周额度墙拦截，仅 `auto`、`composer-2.5` 与 Grok 可通；额度内 `auto` 获 9.00/9.00（19.6s），`composer-2.5-fast` 获 8.50/9.00（14.5s）；禁用 8 个默认远程 MCP 后 CLI 冷启耗时下降 49.2%。",
    "quip": "骂完账单手还是续费，但 200 刀买回来 27 个第三方模型全弹周额度墙。",
    "roast": "最贵的 VS Code 皮肤，也是最难戒掉的那一款。骂点全是实打实的，去年定价改版逼到 CEO 亲自发文退款，今年实测 200 美元 Ultra 套餐，31 个非 Claude 第三方模型里 27 个直接弹窗拦路，合着交高价买了个自家模型加 Grok 专享卡。偏偏被骂了一年黑盒的 Auto 路由和 Composer 2.5 Fast 实测跑出 9/9 满分和 14.5 秒极速，建议顺手关掉默认塞进去的 8 个未登录远程 MCP，省下 24 秒冷启动干等。",
    "tags": [
      "年化破十亿",
      "27/31额度墙",
      "Auto实测9/9",
      "MCP冷启24秒"
    ],
    "relatedEntities": [
      "claude-5-6",
      "gpt-6-3-astra",
      "gpt-6-2",
      "gemini-4",
      "claude-fable-opus",
      "grok-4",
      "kimi-k3",
      "mcp",
      "windsurf",
      "trae",
      "zed-ai",
      "kiro",
      "github-copilot",
      "vercel-v0"
    ],
    "sources": [
      {
        "sourceType": "official",
        "label": "Cursor · Past, Present, and Future ($1B ARR)",
        "url": "https://cursor.com/blog/series-d"
      },
      {
        "sourceType": "official",
        "label": "Cursor · Clarifying our pricing 致歉与退款公告 (2025-07-04)",
        "url": "https://cursor.com/en/blog/june-2025-pricing"
      },
      {
        "sourceType": "official",
        "label": "Cursor · Composer 2.5 发布公告 (2026-05-18)",
        "url": "https://cursor.com/blog/composer-2-5"
      },
      {
        "sourceType": "x_pulse",
        "label": "X · 开发者拆解 Composer 2 疑似 Kimi K2.5 RL 底模 (HN 276 pts)",
        "url": "https://x.com/fynnso/status/2034706304875602030"
      },
      {
        "sourceType": "commentary",
        "label": "Simon Willison · Cursor 定价风波独立评析",
        "url": "https://simonwillison.net/2025/Jul/5/cursor-clarifying-our-pricing/"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · Clarifying our pricing 讨论 (84 pts / 89 cmts)",
        "url": "https://news.ycombinator.com/item?id=44470148"
      },
      {
        "sourceType": "self_test",
        "label": "实测证据卡 · 31 模型周额度探活 + 8 MCP 24 秒冷启 A/B",
        "url": "https://pixelieee.github.io/aifind/?view=dossier&entity=cursor"
      }
    ],
    "events": [
      [
        "2025-07-04",
        "定价翻车 CEO 公开退款道歉",
        "6 月计费切换触发意外扣费潮，官方退还三周超额账单。",
        {
          "sourceType": "official",
          "label": "Clarifying our pricing",
          "url": "https://cursor.com/en/blog/june-2025-pricing"
        },
        {
          "category": "agent",
          "isBoomerang": true
        }
      ],
      [
        "2026-03-20",
        "Composer 2 底模来源遭社区深扒",
        "X 帖子质疑 Composer 2 基于 Kimi K2.5 微调引发 HN 276 赞讨论。",
        {
          "sourceType": "x_pulse",
          "label": "X 原帖",
          "url": "https://x.com/fynnso/status/2034706304875602030"
        },
        {
          "category": "agent",
          "isBoomerang": true
        }
      ],
      [
        "2026-12-13",
        "Ultra 31 模型实测与 Auto 反转",
        "27/31 第三方模型遭周额度墙拦截，但 Auto 获 9/9 满分。",
        {
          "sourceType": "self_test",
          "label": "AIFind 实测卡",
          "url": "https://pixelieee.github.io/aifind/?view=dossier&entity=cursor"
        },
        {
          "category": "agent",
          "isBoomerang": true
        }
      ]
    ],
    "danmakuSeeds": [
      "交了 200 刀 Ultra 点开第三方模型全弹窗，气得我顺手测了 Auto 反而真香",
      "把默认那 8 个远程 MCP 关掉，启动直接快一半",
      "定价表像高数微积分，但 Tab 键手感确实一时戒不掉"
    ]
  },
  {
    "id": "windsurf",
    "name": "Windsurf（现并入 Devin Desktop）",
    "short": "Windsurf",
    "vendor": "Cognition AI (原 Codeium)",
    "aliases": "Windsurf Codeium Cascade 收购罗生门",
    "entityType": "ide",
    "tier": "72小时罗生门 · 卖壳劝退",
    "rankTier": "drag",
    "baseScore": 78,
    "penalties": [
      12,
      8
    ],
    "baseReason": "曾以 Cascade 代理流与低价订阅成为 Cursor 最有力挑战者，推动 IDE 走向多文件 Agent 协同",
    "penaltyReasons": [
      "2025 年 7 月上演 72 小时变局：OpenAI 30 亿美元收购谈崩、Google 花 24 亿挖走联创与核心研发、Cognition 接盘剩壳并更名整合",
      "2 号员工在 X 实名控诉期权兑付仅剩原值 1%（HN 672 赞），Cognition 接手三周即发劝退买断通知，用户与团队信任双崩"
    ],
    "summary": "72 小时经历 OpenAI 谈崩、Google 24 亿挖空、Cognition 接壳三连反转，三周后即劝退员工。",
    "data": "原名 Codeium 的 AI 编辑器 Windsurf 在 2025 年 5 月传出获 OpenAI 约 30 亿美元收购协议（HN 667 赞）。7 月 11 日因微软条款谈崩，几小时后 Google DeepMind 以约 24 亿美元授权与反向挖角带走联创 CEO Varun Mohan 及核心研发（The Verge 报道、HN 1,055 赞）。7 月 14 日 Cognition 宣布收购剩余资产与约 200 名员工（HN 502 赞）。7 月 24 日 Windsurf 2 号员工在 X 发文控诉仅拿到原估值 1% 兑付（HN 672 赞、525 评）；8 月 5 日 TechCrunch 披露 Cognition 收购仅三周即向原团队发出离职买断与高强度加班最后通牒，产品随后逐步并入 Devin Desktop。",
    "quip": "老板拿 24 亿去谷歌，二号员工分到 1%，接盘三周就开始发离职大礼包。",
    "roast": "硅谷 AI 创业圈最魔幻的 72 小时商战切片。本来是唯一能和 Cursor 掰手腕的选手，结果一个周末把三家巨头剧本演了个遍，OpenAI 谈崩、谷歌直接掏 24 亿把大脑挖走、Cognition 冲进来收壳子。最让人寒心的是原二号员工在 X 晒出期权缩水到 1%，新东家接手三周又亮出买断劝退门。好产品死于资本拆卖，留给打工人的全是阴影。",
    "tags": [
      "72小时变局",
      "谷歌24亿挖人",
      "期权仅剩1%",
      "三周劝退"
    ],
    "relatedEntities": [
      "devin",
      "cursor",
      "trae"
    ],
    "sources": [
      {
        "sourceType": "official",
        "label": "Cognition · 收购 Windsurf 剩余资产公告 (2025-07-14)",
        "url": "https://cognition.ai/blog/windsurf"
      },
      {
        "sourceType": "commentary",
        "label": "The Verge · OpenAI 谈崩与 Google 24 亿挖走 Windsurf CEO",
        "url": "https://www.theverge.com/openai/705999/google-windsurf-ceo-openai"
      },
      {
        "sourceType": "commentary",
        "label": "TechCrunch · 收购三周后 Cognition 劝退原团队",
        "url": "https://techcrunch.com/2025/08/05/three-weeks-after-acquiring-windsurf-cognition-offers-staff-the-exit-door/"
      },
      {
        "sourceType": "x_pulse",
        "label": "X · Windsurf 2号员工控诉期权兑付仅 1% 原帖 (HN 672 pts)",
        "url": "https://x.com/premqnair/status/1948420769945682413"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · OpenAI 交易告吹与谷歌挖角热议 (1055 pts / 685 cmts)",
        "url": "https://news.ycombinator.com/item?id=44536988"
      }
    ],
    "events": [
      [
        "2025-05-06",
        "传 OpenAI 30 亿美元收购",
        "成为 Cursor 最大竞争筹码，HN 获 667 赞。",
        {
          "sourceType": "hn_reddit",
          "label": "HN #43900877",
          "url": "https://news.ycombinator.com/item?id=43900877"
        },
        {
          "category": "agent",
          "isBoomerang": false
        }
      ],
      [
        "2025-07-11",
        "交易告吹、Google 24 亿反向挖角",
        "联创与核心研究员集体加入 DeepMind，HN 爆至 1,055 赞。",
        {
          "sourceType": "commentary",
          "label": "The Verge",
          "url": "https://www.theverge.com/openai/705999/google-windsurf-ceo-openai"
        },
        {
          "category": "agent",
          "isBoomerang": true
        }
      ],
      [
        "2025-07-24",
        "2 号员工控诉期权仅剩 1%",
        "反向收购结构引爆硅谷期权信任危机，HN 672 赞。",
        {
          "sourceType": "x_pulse",
          "label": "X 原帖",
          "url": "https://x.com/premqnair/status/1948420769945682413"
        },
        {
          "category": "agent",
          "isBoomerang": true
        }
      ],
      [
        "2025-08-05",
        "Cognition 接盘三周启动劝退",
        "向原 Windsurf 员工发出离职买断最后通牒。",
        {
          "sourceType": "commentary",
          "label": "TechCrunch",
          "url": "https://techcrunch.com/2025/08/05/three-weeks-after-acquiring-windsurf-cognition-offers-staff-the-exit-door/"
        },
        {
          "category": "agent",
          "isBoomerang": true
        }
      ]
    ],
    "danmakuSeeds": [
      "一周换三个东家，比我 Git 切分支切得还勤快",
      "反向收购把创始人送进大厂领 24 亿，把早期员工留原地领 1%，太魔幻",
      "当年 Cascade 刚出来时真以为要掀翻 Cursor，结果先把自己拆了"
    ]
  },
  {
    "id": "trae",
    "name": "字节跳动 Trae",
    "short": "Trae",
    "vendor": "字节跳动",
    "aliases": "ByteDance Trae IDE 免费编辑器 遥测",
    "entityType": "ide",
    "tier": "免费拉新 · 遥测抓包",
    "rankTier": "watch",
    "baseScore": 79,
    "penalties": [
      8.5,
      4
    ],
    "baseReason": "以激进免费前沿模型额度切入 AI IDE 赛道，大幅降低个人开发者与学生尝鲜门槛，后续 2.0.2 补丁压低了后台进程开销",
    "penaltyReasons": [
      "2025 年 7 月安全研究者公开抓包报告证实空闲常驻 30+ 进程，且关闭设置中遥测开关后仍持续向 byteoversea.com 发包（HN 954 赞）",
      "官方回应承认原开关仅管底层 VS Code 遥测，叠加代码索引与训练条款引发大量欧美企业防火墙封禁"
    ],
    "summary": "靠免费顶级模型拉新，但遭 954 赞 HN 抓包实锤关闭遥测仍发包、空闲常驻 30+ 进程。",
    "data": "字节跳动推出的 VS Code 分支 AI 编辑器 Trae 依靠免费接入前沿模型迅速起量。2025 年 7 月 27 日，独立开发者 `segmentationf4u1t` 在 GitHub 发布网络与进程分析报告 `trae_telemetry_research`（HN 954 赞、366 评），实测 Trae 常驻 30 余进程（标准 VS Code 约 9 个），且即便在 UI 关闭遥测开关仍持续向 `byteoversea.com` 传输数据批次。随后字节澄清 Discord 删帖系误触关键词过滤，更新说明承认旧开关仅覆盖底层 VS Code 遥测，并通过 2.0.2 版本优化进程数，但企业安全合规顾虑已成长期标签。",
    "quip": "免费送你模型额度写代码，顺手在后台开 30 个进程往海外域名打招呼。",
    "roast": "大厂砸钱换用户的标准模板，送免费前沿模型确实让不少人直呼真香，直到安全研究员顺手抓了个包，30 多个常驻进程加上关掉遥测开关照样往自家域名发包，HN 直接炸出 954 赞。官方最后解释那个开关只管 VS Code 原生层、不管自家加的模块，堪称免责文学典范。写写公开玩具 Demo 薅羊毛没问题，谁敢把公司核心私有代码往里拖。",
    "tags": [
      "免费猛攻",
      "954赞遥测抓包",
      "30+进程",
      "企业禁用风险"
    ],
    "relatedEntities": [
      "bytedance-seed",
      "cursor",
      "windsurf"
    ],
    "sources": [
      {
        "sourceType": "github",
        "label": "GitHub · segmentationf4u1t/trae_telemetry_research (抓包实锤)",
        "url": "https://github.com/segmentationf4u1t/trae_telemetry_research"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · Trae IDE 性能与遥测分析热议 (954 pts / 366 cmts)",
        "url": "https://news.ycombinator.com/item?id=44703164"
      },
      {
        "sourceType": "official",
        "label": "Trae · 官方网站与隐私政策页",
        "url": "https://www.trae.ai/"
      }
    ],
    "events": [
      [
        "2025-07-27",
        "遥测抓包引爆 HN 954 赞",
        "实锤关闭遥测开关后仍向 byteoversea.com 持续传输且常驻 30+ 进程。",
        {
          "sourceType": "github",
          "label": "抓包仓库",
          "url": "https://github.com/segmentationf4u1t/trae_telemetry_research"
        },
        {
          "category": "agent",
          "isBoomerang": true
        }
      ],
      [
        "2025-07-30",
        "官方承认旧开关只管底层",
        "改写 UI 提示并推送 2.0.2 补丁压低进程开销。",
        {
          "sourceType": "hn_reddit",
          "label": "HN #44703164",
          "url": "https://news.ycombinator.com/item?id=44703164"
        },
        {
          "category": "agent",
          "isBoomerang": true
        }
      ]
    ],
    "danmakuSeeds": [
      "遥测开关只管 VS Code 原生层，那放个总开关的样子糊弄谁呢",
      "学生写毕设和公开小玩具真香，公司内网早拉黑域名了",
      "免费的东西往往在后台进程数里标好了价格"
    ]
  },
  {
    "id": "zed-ai",
    "name": "Zed AI",
    "short": "Zed AI",
    "vendor": "Zed Industries",
    "aliases": "Zed Rust 编辑器 ACP Agentic Editing",
    "entityType": "ide",
    "tier": "Rust 极速派 · 开放协议",
    "rankTier": "top",
    "baseScore": 87,
    "penalties": [
      2.5,
      2
    ],
    "baseReason": "纯 Rust 原生 GPU 渲染带来碾压 Electron 阵营的启动与滚动帧率，联合 JetBrains 推动 ACP 开放协议让外部 Coding Agent 无缝接入编辑器",
    "penaltyReasons": [
      "插件生态与扩展成熟度较 VS Code 分支（Cursor/Copilot）仍有明显差距",
      "内置自主 Agent 生态热度与社区普及度仍低于商业巨头"
    ],
    "summary": "纯 Rust 极速开源编辑器，联合 JetBrains 推动 ACP 协议打通外部 Coding Agent 开放互通。",
    "data": "由原 Atom 核心团队用 Rust 重写的开源编辑器 `zed-industries/zed` 在 2025 年 5 月上线 Agentic Editing（HN 58 赞），并于 2025 年 10 月联合 JetBrains 推动 Agent Client Protocol（ACP）开放互操作标准，使外部终端 Agent（如 Claude Code、Gemini/Antigravity、OpenCode 等）可直接嵌入编辑器协作而无需被单一厂商锁定（HN 32 赞）。其原生响应速度远超 Electron 编辑器，短板集中在长尾插件生态。",
    "quip": "受够 Electron 吃光 8G 内存的人，最后都跑来 Rust 编辑器里借 ACP 插外部 Agent。",
    "roast": "编辑器里的反 Electron 清流。别的 AI IDE 光开机加远程插件能卡你半分钟，Zed 点下去秒开、滚大文件丝滑到像本地记事本。更聪明的是它不学别人圈地锁死模型，干脆拉着 JetBrains 一起推 ACP 开放协议，让各家终端 Agent 直接插进编辑器干活。唯一劝退点就是老 VS Code 用户习惯的那一堆小众插件未必全找得到。",
    "tags": [
      "Rust原生极速",
      "ACP开放协议",
      "开源编辑器",
      "反Electron"
    ],
    "relatedEntities": [
      "mcp",
      "opencode",
      "claude-code",
      "cursor",
      "continue-ide"
    ],
    "sources": [
      {
        "sourceType": "github",
        "label": "GitHub · zed-industries/zed 官方开源仓库",
        "url": "https://github.com/zed-industries/zed"
      },
      {
        "sourceType": "official",
        "label": "Zed · Agentic Editing 官方发布博客 (2025-05-07)",
        "url": "https://zed.dev/blog/fastest-ai-code-editor"
      },
      {
        "sourceType": "official",
        "label": "JetBrains × Zed · ACP 开放互操作协议联合公告 (2025-10-06)",
        "url": "https://blog.jetbrains.com/ai/2025/10/jetbrains-zed-open-interoperability-for-ai-coding-agents-in-your-ide/"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · Agentic Editing in Zed 讨论 (58 pts)",
        "url": "https://news.ycombinator.com/item?id=43913896"
      }
    ],
    "events": [
      [
        "2025-05-07",
        "上线极速 Agentic Editing",
        "把原生 Rust 性能带进多文件 AI 编程面板。",
        {
          "sourceType": "official",
          "label": "Zed Blog",
          "url": "https://zed.dev/blog/fastest-ai-code-editor"
        },
        {
          "category": "agent",
          "isBoomerang": false
        }
      ],
      [
        "2025-10-06",
        "联手 JetBrains 推 ACP 标准",
        "用开放编辑协议对抗大厂 IDE 封闭锁定。",
        {
          "sourceType": "official",
          "label": "JetBrains × Zed",
          "url": "https://blog.jetbrains.com/ai/2025/10/jetbrains-zed-open-interoperability-for-ai-coding-agents-in-your-ide/"
        },
        {
          "category": "agent",
          "isBoomerang": false
        }
      ]
    ],
    "danmakuSeeds": [
      "切回 Zed 打开十万行项目那一秒，感觉电脑多活了三年",
      "ACP 协议方向太对了，编辑器做好编辑，Agent 交给外头卷",
      "只要我要用的那几个插件补齐，立马彻底告别 Electron"
    ]
  },
  {
    "id": "kiro",
    "name": "AWS Kiro",
    "short": "AWS Kiro",
    "vendor": "Amazon Web Services",
    "aliases": "AWS Kiro Spec-Driven Development SDD 亚马逊",
    "entityType": "ide",
    "tier": "规格驱动 · 账单惨案",
    "rankTier": "watch",
    "baseScore": 76,
    "penalties": [
      7.5,
      4
    ],
    "baseReason": "旗帜鲜明主打 Spec-Driven Development（SDD，先写需求/设计/任务规格再产码），精准击中 Vibe Coding 屎山痛点",
    "penaltyReasons": [
      "2025 年 8 月公布正式定价拆分 Vibe 与 Spec 计费请求，被媒体与 HN 群嘲为「钱包毁灭惨案」（The Register 报道、HN 90 赞）",
      "公测期排队限流与强绑定重型流程导致小改代码显得冗长繁琐"
    ],
    "summary": "主打先写 Spec 再写码的规格驱动 IDE，但 2025 年 8 月新定价被媒体群嘲成「钱包毁灭惨案」。",
    "data": "AWS 于 2025 年推出面向企业工程的 AI IDE Kiro，核心卖点是 Spec-Driven Development（将提示自动拆解为需求文档、架构设计、任务列表再落代码）。但在 2025 年 8 月公布正式商业化收费方案时，因将交互拆分为昂贵的 Vibe 请求与 Spec 请求并收紧月度配额，遭 The Register 撰文痛批为「a wallet-wrecking tragedy」并登上 HN 90 赞、84 评热议，后续社区虽吸收其 SDD 理念到开源 Skill，但 Kiro 本身口碑明显受挫。",
    "quip": "先写 Spec 再写码的理念挺正经，收费表一公布先把开发者钱包吓跑了。",
    "roast": "亚马逊进场卷 AI IDE 选了个很稳的切入点，不跟风吹 Vibe Coding，主打先把需求文档和任务清单写清楚再动代码，正中企业架构师心坎。结果八月一亮定价表全网傻眼，把一次开发拆成两种额度计费，复杂任务跑两趟额度直接见底，被外媒直接起标题骂成钱包毁灭惨案。好点子最后全被社区抄进开源 Skill 了，本体反倒不温不火。",
    "tags": [
      "规格驱动SDD",
      "定价翻车",
      "AWS出品",
      "理念留人走"
    ],
    "relatedEntities": [
      "cursor",
      "github-copilot",
      "claude-fable-opus"
    ],
    "sources": [
      {
        "sourceType": "official",
        "label": "AWS · Kiro Spec-Driven IDE 官网",
        "url": "https://kiro.dev/"
      },
      {
        "sourceType": "commentary",
        "label": "The Register · AWS Kiro 定价遭批钱包毁灭惨案 (2025-08-18)",
        "url": "https://www.theregister.com/2025/08/18/aws_updated_kiro_pricing/"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · AWS Kiro 定价争议热议 (90 pts / 84 cmts)",
        "url": "https://news.ycombinator.com/item?id=44942600"
      }
    ],
    "events": [
      [
        "2025-07",
        "凭 Spec-Driven 概念火速出圈",
        "先规格后编码击中大仓失控痛点，公测排队挤爆。",
        {
          "sourceType": "official",
          "label": "Kiro 官网",
          "url": "https://kiro.dev/"
        },
        {
          "category": "agent",
          "isBoomerang": false
        }
      ],
      [
        "2025-08-18",
        "新定价引发全网吐槽",
        "拆额度计费被 The Register 痛批钱包惨案，登 HN 90 赞。",
        {
          "sourceType": "commentary",
          "label": "The Register",
          "url": "https://www.theregister.com/2025/08/18/aws_updated_kiro_pricing/"
        },
        {
          "category": "agent",
          "isBoomerang": true
        }
      ]
    ],
    "danmakuSeeds": [
      "SDD 思路确实好，现在大家直接写成开源 Skill 免费用，不用交 AWS 过路费",
      "不愧是 AWS，连做个编辑器定价都要搞出 EC2 账单的复杂味",
      "改两行 CSS 也要走三步 Spec 审批，小活能急死人"
    ]
  },
  {
    "id": "github-copilot",
    "name": "GitHub Copilot",
    "short": "GitHub Copilot",
    "vendor": "GitHub / Microsoft",
    "aliases": "GitHub Copilot Coding Agent VS Code 补全",
    "entityType": "ide",
    "tier": "补全老干部 · 巨头转身",
    "rankTier": "hammer",
    "baseScore": 89,
    "penalties": [
      3.5,
      2.5
    ],
    "baseReason": "GitHub 2025 Octoverse 披露约 80% 新开发者首周即使用 Copilot，企业合规采购壁垒无敌，2025-05 补齐异步 Coding Agent 与多模型切换",
    "penaltyReasons": [
      "早期版权代码复述争议（HN 1,280 赞）与系统提示泄露（HN 910 赞）成为行业合规教科书级黑历史",
      "大厂节奏稳重有余而锐度不足，在深度多文件 Agent 手感上长期追赶 Cursor 与终端新贵"
    ],
    "summary": "教会全行业按 Tab 的老大哥，约 80% GitHub 新人首周启用，2025 年补齐异步 Coding Agent。",
    "data": "GitHub Octoverse 2025 报告披露约 80% 的新注册开发者在加入 GitHub 第一周即使用 Copilot，稳坐企业采购默认位。2025 年 5 月 19 日上线异步 GitHub Copilot Coding Agent 公测（HN 564 赞、357 评），支持直接认领 Issue、在 GitHub Actions 环境跑测试并提交 Draft PR，并逐步放开多模型选择。历史争议方面，2021 年被开发者在 X 实锤复述带脏话的开源版权代码（HN 1,280 赞）及 2023 年提示词泄露（HN 910 赞）至今仍是 AI 版权辩论高频引用案。",
    "quip": "教会全世界按 Tab 的老干部，没它不行，有它又总想偷偷切去终端卷新玩具。",
    "roast": "AI 编程界资历最老的编制内大爷。80% 新人进 GitHub 第一周就用它，公司 IT 部门闭眼过审，这是所有创业 IDE 羡慕不来的护城河。2025 年终于把异步 Coding Agent 接进 Issue 和 Actions，算跟上了时代节奏。唯一气质没变的就是像大厂标准件，安全、稳妥、够用，但永远比 Cursor 和一线终端慢半拍锋芒。",
    "tags": [
      "80%新人首周用",
      "企业采购默认",
      "异步Issue代理",
      "早期版权争议"
    ],
    "relatedEntities": [
      "cursor",
      "codex-cli",
      "claude-code",
      "mcp",
      "kiro"
    ],
    "sources": [
      {
        "sourceType": "official",
        "label": "GitHub Octoverse 2025 · 约 80% 新开发者首周使用 Copilot",
        "url": "https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/"
      },
      {
        "sourceType": "official",
        "label": "GitHub Changelog · Copilot Coding Agent 公测 (2025-05-19)",
        "url": "https://github.blog/changelog/2025-05-19-github-copilot-coding-agent-in-public-preview/"
      },
      {
        "sourceType": "hn_reddit",
        "label": "HN · GitHub Copilot Coding Agent 发布热议 (564 pts / 357 cmts)",
        "url": "https://news.ycombinator.com/item?id=44031432"
      },
      {
        "sourceType": "x_pulse",
        "label": "X · Armin Ronacher 实锤早期 Copilot 复述版权代码 (HN 1280 pts)",
        "url": "https://x.com/mitsuhiko/status/1410886329924194309"
      }
    ],
    "events": [
      [
        "2021-07-02",
        "早期开源版权复述风波",
        "被 Armin Ronacher 抓包复述雷神之锤代码与注释，登 HN 1,280 赞。",
        {
          "sourceType": "x_pulse",
          "label": "@mitsuhiko 原帖",
          "url": "https://x.com/mitsuhiko/status/1410886329924194309"
        },
        {
          "category": "agent",
          "isBoomerang": true
        }
      ],
      [
        "2025-05-19",
        "转身推出异步 Coding Agent",
        "打通 Issue 认领、Actions 跑测与自动 Draft PR，HN 获 564 赞。",
        {
          "sourceType": "official",
          "label": "GitHub Blog",
          "url": "https://github.blog/changelog/2025-05-19-github-copilot-coding-agent-in-public-preview/"
        },
        {
          "category": "agent",
          "isBoomerang": false
        }
      ]
    ],
    "danmakuSeeds": [
      "没有它替全行业教会 Tab 键，后面这些百亿 IDE 连门都进不来",
      "大厂合规审批唯一一路绿灯的工具，这就是亲爹是微软的含金量",
      "接进 GitHub Issue 自动开 Draft PR 确实省了好多修小毛病的时间"
    ]
  },
  {
    "id": "continue-ide",
    "name": "Continue（开源 IDE 助手）",
    "short": "Continue",
    "vendor": "Continue Dev",
    "aliases": "Continue continuedev VS Code JetBrains 开源补全",
    "entityType": "ide",
    "tier": "开源中立 · 企业自托管",
    "rankTier": "solid",
    "baseScore": 81.5,
    "penalties": [
      2.8,
      2.2
    ],
    "baseReason": "同时覆盖 VS Code 与 JetBrains 的成熟开源 AI 编程扩展，完全模型中立，适合内网自托管 Qwen/DeepSeek/Ollama 与自定义规则集",
    "penaltyReasons": [
      "在重度多文件自主 Agent 编排体验上不及纯终端新贵与闭源旗舰 IDE",
      "依赖用户自行拼装模型与上下文提供器，开箱惊艳感弱于一体化商业产品"
    ],
    "summary": "横跨 VS Code 与 JetBrains 的老牌开源中立插件，内网自托管本地模型的稳妥底座。",
    "data": "开源项目 `continuedev/continue` 长期深耕 VS Code 与 JetBrains 双生态，支持自由对接 Ollama、vLLM、OpenRouter 与私有部署模型，并提供可共享的团队配置模块（Hub）。在商业 IDE 频现定价波动与云端遥测顾虑的背景下，Continue 依然是金融、政企与强隐私研发团队部署本地开源模型补全与问答的稳健基座。",
    "quip": "没那么炫酷，但公司内网断网跑本地 Qwen 补全时，你第一个想起来的还是它。",
    "roast": "开源 IDE 扩展圈里的老实中立派。既不搞月费 200 美元盲盒，也不背着你往云端传代码，VS Code 和 JetBrains 全家桶通吃，接上 Ollama 跑本地 Qwen3-Coder 稳如老狗。论全自动写整仓项目的华丽程度肯定干不过新派终端，但在不能出内网的合规环境里，能安稳干活就是最大本事。",
    "tags": [
      "VSCode+JetBrains",
      "内网自托管",
      "完全模型中立",
      "开源老牌"
    ],
    "relatedEntities": [
      "qwen-3",
      "deepseek-v4",
      "openrouter",
      "zed-ai"
    ],
    "sources": [
      {
        "sourceType": "github",
        "label": "GitHub · continuedev/continue 官方开源仓",
        "url": "https://github.com/continuedev/continue"
      },
      {
        "sourceType": "official",
        "label": "Continue · 官方文档与本地模型配置指南",
        "url": "https://docs.continue.dev/"
      },
      {
        "sourceType": "openrouter",
        "label": "OpenRouter · Continue 官方集成文档与路由支持",
        "url": "https://openrouter.ai/rankings"
      }
    ],
    "events": [
      [
        "2025",
        "推 Continue Hub 模块化共享",
        "将模型、规则与上下文源做成可复用配置块，稳固企业自托管基本盘。",
        {
          "sourceType": "official",
          "label": "Continue Docs",
          "url": "https://docs.continue.dev/"
        },
        {
          "category": "agent",
          "isBoomerang": false
        }
      ]
    ],
    "danmakuSeeds": [
      "内网断网环境下，Continue 配 Ollama 跑 Qwen3 简直是救命稻草",
      "JetBrains 老用户没得选时的稳妥老伙计",
      "不花哨不作妖，就是多步 Agent 能力弱一点"
    ]
  }
];
