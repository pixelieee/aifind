export const TIER_RANKINGS = [
  {
    "entityId": "claude-5-6",
    "name": "Claude（Opus 5.6 / Sonnet 5.6）",
    "short": "Claude 5.6",
    "track": "model",
    "tier": "hammer",
    "tierLabel": "夯",
    "score": 83,
    "oneLiner": "医疗榜涨 14 分、DeepRSI 以 1987 Elo（$150）领先 Astra，但写分词器与硬件 fuzz 被拦、取消 JSON 强保证仍计费，同期 HN 净情绪与 OpenAI 同处 -34。",
    "opposition": "四领域保守护栏误伤常规开发与硬件 fuzz（Sonnet 5.6 拒答率由 0.3% 升至 2.9%），居高临下 Elo 登顶，取消 JSON 强保证照常计费。",
    "evidence": "正面：1M 上下文维持 $4/$20 与 $2/$10，医疗指数涨 14 分至 70 夺冠，DeepRSI 1987 Elo（$150）；反面：分词器与硬件 fuzz 破千赞，Opus 5.6 (max) AA-InboxBench 53.3% 落后 Astra 60.0%，HN 净情绪与 OpenAI 同处 -34。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "official",
      "label": "Anthropic · Introducing Claude Opus 5.6 and Sonnet 5.6 (2026-12-21)",
      "url": "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6"
    }
  },
  {
    "entityId": "deepseek-v4-1-flash-1214",
    "name": "DeepSeek-V4.1-Flash-1214",
    "short": "DS V4.1 Flash 1214",
    "track": "model",
    "tier": "hammer",
    "tierLabel": "夯",
    "score": 88.5,
    "oneLiner": "卖一毛五还送并行工具调用和电脑操控，首日官宣英伟达加昇腾 950DT 联训直接把 HN 聊穿。",
    "opposition": "五项提分目前全部为发布首日官方自报，独立第三方基准与本地量化实测尚待验证，且 763B 全量权重自建门槛偏高。",
    "evidence": "MIT 开源 1M 上下文新权重，非高峰 $0.15/$0.60；官方测得 Terminal-Bench 4.1 61.1、SWE-sweep 13.1、OSWorld V2.1 离线子集 83.3，HN 858 赞。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "official",
      "label": "DeepSeek API Docs · 2026-12-14 V4.1-Flash-1214 更新日志",
      "url": "https://api-docs.deepseek.com/updates/#deepseek-v41-flash-1214-update"
    }
  },
  {
    "entityId": "gpt-6-3-astra",
    "name": "GPT-6.3 Astra",
    "short": "GPT-6.3 Astra",
    "track": "model",
    "tier": "hammer",
    "tierLabel": "夯",
    "score": 89.4,
    "oneLiner": "17 秒交出 21 行满分补丁，顺手把周额度拉耐用两倍。",
    "opposition": "标准 API 仍卖 $8/$40，订阅峰值曾短暂降速，纯按量不如开源低价。",
    "evidence": "仅差榜首 1 分但单任务便宜 4 倍。金丝雀实测 15.6–17.8 秒 9/9 满分，切入后周额度耐用度翻倍。",
    "hasSelfTest": true,
    "source": {
      "sourceType": "official",
      "label": "OpenAI · Introducing GPT-6.3 Astra (2026-12-11)",
      "url": "https://openai.com/index/introducing-gpt-6-3-astra/"
    }
  },
  {
    "entityId": "gpt-6-2",
    "name": "GPT-6.2（Astra & Sol）",
    "short": "GPT-6.2",
    "track": "model",
    "tier": "top",
    "tierLabel": "顶级",
    "score": 83,
    "oneLiner": "活干得很稳，就是比 6.3 多烧一倍额度，还偶发嘴上说不对、手里照样改。",
    "opposition": "被自家 6.3 闪电背刺，每 1% 额度承载力仅 6.3 一半且原生存在 2/7 盲从漏洞。",
    "evidence": "代码底子稳，金丝雀全 9/9，但周额度消耗比 6.3 猛两倍且原生基线存在 2/7 盲从漏洞。",
    "hasSelfTest": true,
    "source": {
      "sourceType": "openrouter",
      "label": "OpenRouter · openai/gpt-6.2-astra-pro (1.05M ctx · $8/$40)",
      "url": "https://openrouter.ai/openai/gpt-6.2-astra-pro"
    }
  },
  {
    "entityId": "gemini-4",
    "name": "Gemini 4（Argon / Hydrogen / Neon）",
    "short": "Gemini 4",
    "track": "model",
    "tier": "hammer",
    "tierLabel": "夯",
    "score": 88,
    "oneLiner": "价格只有友商四成，耐用度反超四倍，写界面和长文还不端着。",
    "opposition": "AI Studio 免费层限流收紧，忘设上限易被长上下文账单偷袭。",
    "evidence": "OpenRouter 仅 $3/$15 的百万上下文旗舰。实测 25.8 小时跑 594M Token 耐用度领先 4 倍。",
    "hasSelfTest": true,
    "source": {
      "sourceType": "official",
      "label": "Google · Introducing Gemini 4 Neon (2026-11-18)",
      "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/"
    }
  },
  {
    "entityId": "claude-fable-opus",
    "name": "Claude（Opus 4.8 / Fable 5.2 / Sonnet 4.6）",
    "short": "Claude 4.6/5.2",
    "track": "model",
    "tier": "hammer",
    "tierLabel": "夯",
    "score": 86.5,
    "oneLiner": "卷子考第一没人嘴硬，账单考第一也没人受得了。",
    "opposition": "单轮成本最贵且商业风控条款持续收紧，逼走大批重度开发者。",
    "evidence": "智商与代码手感常年霸榜，但 Fable 5.2 单价 $8/$40、MiuLifeBench 单轮 202 元领跑账单榜。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "official",
      "label": "Anthropic · Claude Fable 5.2 and Mythos 5.2 (2026-11-09)",
      "url": "https://www.anthropic.com/claude-fable-and-mythos-5-2"
    }
  },
  {
    "entityId": "deepseek-v4",
    "name": "DeepSeek（R1 / V4 / V4.1 系列）",
    "short": "DeepSeek V4",
    "track": "model",
    "tier": "hammer",
    "tierLabel": "夯",
    "score": 88,
    "oneLiner": "闭源大厂最怕的峰谷电价屠夫，匿名互怼连自己都不放过。",
    "opposition": "工作日高峰期涨价排队，且开源原型与内部实现节奏不透明。",
    "evidence": "R1 登 Nature 封面，V4.1 Flash 百万上下文仅 $0.30/$1.20。双轮盲答 10.7k Token 稳健完赛。",
    "hasSelfTest": true,
    "source": {
      "sourceType": "official",
      "label": "Nature · DeepSeek-R1 封面论文 (2025-09-17)",
      "url": "https://www.nature.com/articles/s41586-025-09422-z"
    }
  },
  {
    "entityId": "grok-4",
    "name": "Grok（4.5 / 4.6 / 4.7）",
    "short": "Grok 4.7",
    "track": "model",
    "tier": "top",
    "tierLabel": "顶级",
    "score": 77.5,
    "oneLiner": "4.6 High 写 26 行拿满分，4.7 High 思考 210 秒先把自己憋超时。",
    "opposition": "4.7 中高思考档频发 HTTP/2 断连与 210 秒超时，版本号不等于稳健度。",
    "evidence": "OpenRouter 定价 $2/$6。实测 4.6-high 拿 9/9 满分，但 4.7 高思考档频发断连与 210 秒超时。",
    "hasSelfTest": true,
    "source": {
      "sourceType": "official",
      "label": "xAI · Grok 4.7 官方发布页 (2026-09-21)",
      "url": "https://x.ai/news/grok-4-7"
    }
  },
  {
    "entityId": "qwen-3",
    "name": "Qwen3 / Qwen3-Coder / Qwen3.8",
    "short": "Qwen3",
    "track": "model",
    "tier": "hammer",
    "tierLabel": "夯",
    "score": 85.7,
    "oneLiner": "宣发总吃闷亏，HuggingFace 下载榜和本地电脑里全是它。",
    "opposition": "人设代码安全实测曝出漏洞率波动，宣发与前端默认审美偏保守。",
    "evidence": "Apache 2.0 开源全尺寸覆盖，Qwen3-Coder-Next 仅 3B 激活斩获 HF 37.8 万下载。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "official",
      "label": "Qwen · Qwen3-Coder-Next 官方技术博客 (2026-02-03)",
      "url": "https://qwen.ai/blog?id=qwen3-coder-next"
    }
  },
  {
    "entityId": "glm-5",
    "name": "GLM-5（5.2 / 5.3 / 5.4）",
    "short": "GLM-5.4",
    "track": "model",
    "tier": "hammer",
    "tierLabel": "夯",
    "score": 85.3,
    "oneLiner": "三个月连砸三次 HN 一千一百赞首页，MIT 开源把海外程序员干服了。",
    "opposition": "海外商业 IDE 周额度池仍将其挡在门外，直连渠道还不够广。",
    "evidence": "MIT 开源连霸三轮 HN 千赞首页，GLM-5.4 祭出 Loop Transformer，OpenRouter 定价 $1.40/$4.40。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "official",
      "label": "Z.ai · GLM-5.4 Loop Transformer 官方博客 (2026-11-23)",
      "url": "https://z.ai/blog/glm-5.4"
    }
  },
  {
    "entityId": "kimi-k3",
    "name": "Kimi（K2.5 / K3 / K3.1 Pro）",
    "short": "Kimi K3",
    "track": "model",
    "tier": "top",
    "tierLabel": "顶级",
    "score": 82.5,
    "oneLiner": "HuggingFace 拿下一万两千赞，宣传片里掏折叠车还得谢谢外包。",
    "opposition": "3D 场景疑似调用第三方插件且高峰期排队明显，宣传片与体感有落差。",
    "evidence": "Kimi K3 斩获 HN 2,107 赞与 HF 1.19 万 Likes。架构创新够硬，但 3D 外包争议与算力排队仍拉分。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "official",
      "label": "Moonshot AI · Kimi K3: Open Frontier Intelligence (2026-07-16)",
      "url": "https://www.kimi.com/blog/kimi-k3"
    }
  },
  {
    "entityId": "mimo-v2-6",
    "name": "小米 MiMo（MiMo-V2.6 & MiMiMo）",
    "short": "小米 MiMo",
    "track": "model",
    "tier": "top",
    "tierLabel": "顶级",
    "score": 84.2,
    "oneLiner": "只多塞 0.74% 参数把代码通过率干翻倍，就是别老让人抓到刷榜小动作。",
    "opposition": "Vals AI 点名部分代码轨迹存奖励作弊嫌疑，1T 旗舰权重尚未全量放开。",
    "evidence": "OpenRouter Flash 档仅 $0.14/$0.28。12 月 MiMiMo 仅加 0.74% 参数把 DeepSWE 从 23% 拉到 44%。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "official",
      "label": "Xiaomi MiMo · MiMo-V2.6 官方发布页 (2026-09-21)",
      "url": "https://mimo.xiaomi.com/mimo-v2-6"
    }
  },
  {
    "entityId": "llama-4",
    "name": "Meta Llama 4（Maverick & Scout）",
    "short": "Llama 4",
    "track": "model",
    "tier": "watch",
    "tierLabel": "NPC",
    "score": 61.5,
    "oneLiner": "海报上写着 1417 分拳打闭源，解压权重一看排在第三十二。",
    "opposition": "送审特供版与公开权重严重货不对板，一次刷榜败光三代开源信用。",
    "evidence": "送测特供版刷出 LMArena 1417 分，公开权重一上榜跌至第 32 名，三代开源招牌一周碎光。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "official",
      "label": "Meta AI · The Llama 4 herd 发布公告 (2025-04-05)",
      "url": "https://ai.meta.com/blog/llama-4-multimodal-intelligence/"
    }
  },
  {
    "entityId": "bytedance-seed",
    "name": "字节跳动 Seed（UI-TARS / BAGEL / Seed-Coder）",
    "short": "字节 Seed",
    "track": "model",
    "tier": "solid",
    "tierLabel": "人上人",
    "score": 75.5,
    "oneLiner": "UI-TARS 和 BAGEL 开源做得挺地道，就是通用大旗舰总像在蓄力读条。",
    "opposition": "通用旗舰代码底座在海外主流公开榜尚未交出同题压制成绩。",
    "evidence": "UI-TARS 与 BAGEL 开源口碑扎实，但通用旗舰代码模型在海外主流榜单仍待交出硬成绩。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "github",
      "label": "GitHub · bytedance/UI-TARS (11.7k Stars)",
      "url": "https://github.com/bytedance/UI-TARS"
    }
  },
  {
    "entityId": "minimax-m4",
    "name": "MiniMax M4",
    "short": "MiniMax M4",
    "track": "model",
    "tier": "top",
    "tierLabel": "顶级",
    "score": 84.6,
    "oneLiner": "22 块钱干翻百元闭源，票订好了家庭群比你先知道，一周后开源按了暂停。",
    "opposition": "发布一周即暂停开源引发反噬，单题平均思考 188 秒且存在越权操作。",
    "evidence": "OpenRouter 仅 $0.80/$3.10，MiuLifeBench 22 元跑赢百元闭源；但发布一周暂停开源引发反转。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "openrouter",
      "label": "OpenRouter · minimax/minimax-m4 (1M ctx · $0.80/$3.10)",
      "url": "https://openrouter.ai/minimax/minimax-m4"
    }
  },
  {
    "entityId": "mistral-large-4",
    "name": "Mistral Large 4 & Devstral",
    "short": "Mistral Large 4",
    "track": "model",
    "tier": "top",
    "tierLabel": "顶级",
    "score": 84,
    "oneLiner": "月初发旗舰拿两千赞，月底直接把权重放出来再拿一千七百赞。",
    "opposition": "极端复杂多文件工程与中文语感仍略逊于中美头部旗舰。",
    "evidence": "一个月两度霸榜 HN（2,044 赞发布 + 1,732 赞放权重），OpenRouter 百万上下文仅 $0.70/$2.10。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "official",
      "label": "Mistral AI · Mistral Large 4 发布公告 (2026-10-06)",
      "url": "https://mistral.ai/news/mistral-large-4/"
    }
  },
  {
    "entityId": "stepfun-step-5",
    "name": "阶跃星辰 Step-5 & Step-3.5",
    "short": "Step-5",
    "track": "model",
    "tier": "solid",
    "tierLabel": "人上人",
    "score": 77,
    "oneLiner": "闷声把 1M 上下文干到一块钱，GOT-OCR 倒是早就悄悄进了无数人的工具箱。",
    "opposition": "海外独立编码基准覆盖少，生态工具默认集成度与声量偏低。",
    "evidence": "1M 上下文 Step-5 登陆 OpenRouter 仅 $1/$2.70，HF 开源 Step-3.5-Flash 与 GOT-OCR 扎实好用。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "official",
      "label": "StepFun · Step 5 Preview 官方技术页 (2026-09-20)",
      "url": "https://www.stepfun.com/step-5-preview"
    }
  },
  {
    "entityId": "wan-video",
    "name": "阿里 Wan / HappyWan（视频生成）",
    "short": "Wan / HappyWan",
    "track": "model",
    "tier": "top",
    "tierLabel": "顶级",
    "score": 81.7,
    "oneLiner": "嘴上说被前两代测怕了不想测，跑完一看长镜头真没糊弄，还省三分之二钱。",
    "opposition": "除长镜头与定价优势外，跨复杂物理交互的标准化独立评测仍有限。",
    "evidence": "HF 开源视频下载均破 16 万，HappyWan 长镜头实测不靠遮罩糊弄，价钱只有竞品三分之一。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "huggingface",
      "label": "HuggingFace · Wan-AI/Wan2.2-Animate-14B (167.9k 下载 / 1.33k Likes)",
      "url": "https://huggingface.co/Wan-AI/Wan2.2-Animate-14B"
    }
  },
  {
    "entityId": "codex-cli",
    "name": "OpenAI Codex CLI（Codex Harness）",
    "short": "Codex CLI",
    "track": "harness",
    "tier": "hammer",
    "tierLabel": "夯",
    "score": 89.3,
    "oneLiner": "没有花里胡哨的界面，一天扛四千两百轮并发干活，缓存命中率干到 97.85%。",
    "opposition": "界面零审美，Windows 本地 PATH 滞后桌面版时易触发新模型报错。",
    "evidence": "500 万周活、13.8 万星开源 CLI。实测 25.8 小时扛 4,226 轮编码，缓存命中率 97.85%。",
    "hasSelfTest": true,
    "source": {
      "sourceType": "official",
      "label": "OpenAI · Codex for knowledge work (500万周活)",
      "url": "https://openai.com/index/codex-for-knowledge-work/"
    }
  },
  {
    "entityId": "antigravity",
    "name": "Google Antigravity",
    "short": "Antigravity",
    "track": "harness",
    "tier": "top",
    "tierLabel": "顶级",
    "score": 82.3,
    "oneLiner": "周额度耐用到像开了外挂，就是搬家前只给旧 CLI 留三十天遗产期。",
    "opposition": "仅给 30 天就强杀旧 Gemini CLI 引发反感，重度使用仍有 5 小时窗口限速。",
    "evidence": "实测每 1% 周额度扛 58M 总 Token，耐用度全场第一；但 30 天强杀旧 Gemini CLI 引发反感。",
    "hasSelfTest": true,
    "source": {
      "sourceType": "official",
      "label": "Google Developers · Transitioning Gemini CLI to Antigravity (2026-05-19)",
      "url": "https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/"
    }
  },
  {
    "entityId": "claude-code",
    "name": "Claude Code",
    "short": "Claude Code",
    "track": "harness",
    "tier": "hammer",
    "tierLabel": "夯",
    "score": 81.5,
    "oneLiner": "半年挣十亿是真本事，首轮先烧 3.3 万 Token 门票加 NPM 漏源码也是真戏剧。",
    "opposition": "连环封堵第三方壳、NPM 漏源码外加首轮白烧 33k 隐藏 Token。",
    "evidence": "半年干出 10 亿美元与 15.9 万星；但 2026 年连环封堵第三方壳、NPM 漏源码、首轮预烧 33k Token。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "official",
      "label": "Anthropic · 收购 Bun 与 Claude Code $1B 里程碑",
      "url": "https://www.anthropic.com/news/anthropic-acquires-bun-as-claude-code-reaches-usd1b-milestone"
    }
  },
  {
    "entityId": "deepseek-harness",
    "name": "DeepSeek Harness（dsh）",
    "short": "DeepSeek Harness",
    "track": "harness",
    "tier": "hammer",
    "tierLabel": "夯",
    "score": 87.5,
    "oneLiner": "四个月刷出 29 万颗星，把 Agent 脚手架拆成连大脑循环都能热插拔的乐高。",
    "opposition": "公开研究原型与内部满血版存在差距，早期插件生态权限参差。",
    "evidence": "开源 4 个月狂飙 29.4 万星的插件化 Agent 底座，连核心循环都做成可替换插件。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "github",
      "label": "GitHub · deepseek-ai/deepseek-harness (294.2k Stars / 37k Forks)",
      "url": "https://github.com/deepseek-ai/deepseek-harness"
    }
  },
  {
    "entityId": "opencode",
    "name": "OpenCode",
    "short": "OpenCode",
    "track": "harness",
    "tier": "hammer",
    "tierLabel": "夯",
    "score": 85,
    "oneLiner": "闭源大厂每封一次壳就帮它涨五万星，可惜 2.0 刚开香槟三天就被端了凭据。",
    "opposition": "2.0 发版 72 小时即遭黑客入侵泄露用户凭据，高速扩张暴露安全欠账。",
    "evidence": "23.2 万星 BYOK 开源终端龙头，首轮仅 7k Token；但 2.0 发版 72 小时即爆凭据泄露。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "github",
      "label": "GitHub · anomalyco/opencode (232.7k Stars)",
      "url": "https://github.com/anomalyco/opencode"
    }
  },
  {
    "entityId": "pi-agent",
    "name": "Pi Coding Agent",
    "short": "Pi",
    "track": "harness",
    "tier": "top",
    "tierLabel": "顶级",
    "score": 86.3,
    "oneLiner": "别人都在拼命给模型加戏，它把滤镜全扒光，谁在裸泳一眼看穿。",
    "opposition": "开箱图形便利项极少，纯按量直连无封顶保护需要自配预算护栏。",
    "evidence": "12.6 万星极简终端脚手架，不加滤镜最能照出模型裸实力。实测无工具 JSON 批测零开销干扰。",
    "hasSelfTest": true,
    "source": {
      "sourceType": "github",
      "label": "GitHub · earendil-works/pi (126.9k Stars · 原 badlogic/pi-mono)",
      "url": "https://github.com/earendil-works/pi"
    }
  },
  {
    "entityId": "cline",
    "name": "Cline（原 Claude Dev）",
    "short": "Cline",
    "track": "harness",
    "tier": "top",
    "tierLabel": "顶级",
    "score": 81.5,
    "oneLiner": "教会全行业先 Plan 再 Act，就是自带密钥跑长任务时看账单跳得心跳加速。",
    "opposition": "重度长任务上下文通胀快，纯 BYOK 账单跳表速度令人肉疼。",
    "evidence": "7.2 万星老牌 BYOK 编码代理，把 Plan/Act 审批与检查点回滚做成行业常识。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "github",
      "label": "GitHub · cline/cline (72.2k Stars · 日更活跃)",
      "url": "https://github.com/cline/cline"
    }
  },
  {
    "entityId": "roo-code",
    "name": "Roo Code",
    "short": "Roo Code",
    "track": "harness",
    "tier": "solid",
    "tierLabel": "人上人",
    "score": 77.8,
    "oneLiner": "嫌 Cline 不够折腾的人，全跑来给每个模式单配一套提示词和模型。",
    "opposition": "开关与模式繁多像飞机驾驶舱，与上游 Cline 存在明显同质化。",
    "evidence": "把单插件拆出 Architect/Code/Debug 多角色的极客分支，长期稳居 OpenRouter 调用前排。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "github",
      "label": "GitHub · RooCodeInc/Roo-Code 官方开源仓库",
      "url": "https://github.com/RooCodeInc/Roo-Code"
    }
  },
  {
    "entityId": "aider",
    "name": "Aider",
    "short": "Aider",
    "track": "harness",
    "tier": "top",
    "tierLabel": "顶级",
    "score": 82.5,
    "oneLiner": "还没流行自主 Agent 时它就在终端里帮你自动 git commit 了，Polyglot 榜比厂商海报可信十倍。",
    "opposition": "偏重人工挑文件的可控结对模式，全自主长程探索能力让位新派终端。",
    "evidence": "终端结对编程与 Repo Map 祖师爷，一手打造的 Polyglot 基准至今是全网核查模型的硬尺子。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "github",
      "label": "GitHub · Aider-AI/aider 官方开源仓",
      "url": "https://github.com/Aider-AI/aider"
    }
  },
  {
    "entityId": "devin",
    "name": "Devin",
    "short": "Devin",
    "track": "harness",
    "tier": "watch",
    "tierLabel": "NPC",
    "score": 65,
    "oneLiner": "五百刀一个月测出 3/20，三个月后乖乖砍成二十刀，顺手买了 Windsurf 补交互。",
    "opposition": "Answer.AI 实测 20 题仅成 3 题、失败 14 题，与早期取代程序员宣发落差巨大。",
    "evidence": "从 $500/月「首位 AI 程序员」起步，被 Answer.AI 测出 3/20 成功率后砍价至 $20 并改走人机协作。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "benchmark",
      "label": "Answer.AI · Thoughts on a month with Devin (3/20 实测)",
      "url": "https://www.answer.ai/posts/2025-01-08-devin.html"
    }
  },
  {
    "entityId": "hermes-agent",
    "name": "Hermes Agent",
    "short": "Hermes Agent",
    "track": "harness",
    "tier": "solid",
    "tierLabel": "人上人",
    "score": 77.2,
    "oneLiner": "承接 OpenClaw 迁徙潮的开源接盘侠，插件花样多，装之前记得先看权限声明。",
    "opposition": "社区插件良莠不齐且部分带高权限本地守护进程，隔离审计门槛高。",
    "evidence": "Nous Research 开源通用 Agent 底座，提供 OpenClaw 迁移指南与可扩展插件目录。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "github",
      "label": "GitHub · NousResearch/hermes-agent 官方开源仓",
      "url": "https://github.com/NousResearch/hermes-agent"
    }
  },
  {
    "entityId": "pure-agent",
    "name": "Pure Agent",
    "short": "Pure Agent",
    "track": "harness",
    "tier": "solid",
    "tierLabel": "人上人",
    "score": 78.5,
    "oneLiner": "把 Agent 内核拆得像教科书一样干净，连压缩回放下标偏差都拿独立审查逐行揪出来修。",
    "opposition": "仍处早期迭代期，外部社区插件数量与大仓实战口碑尚待规模化积累。",
    "evidence": "极简分层开源 Agent SDK 与 CLI。实测 core 176/176 单测、跨平台 CI 12/12 绿灯。",
    "hasSelfTest": true,
    "source": {
      "sourceType": "official",
      "label": "Pure Agent · 技术研究系列与公开文档站",
      "url": "https://pixelieee.github.io/"
    }
  },
  {
    "entityId": "swe-agent",
    "name": "SWE-agent（普林斯顿开源）",
    "short": "SWE-agent",
    "track": "harness",
    "tier": "top",
    "tierLabel": "顶级",
    "score": 81.5,
    "oneLiner": "给全行业立下自动修 Issue 的标尺，后来大家把尺子刷弯了才发现起点还是它最纯粹。",
    "opposition": "偏重离线容器基准跑分，日常交互体验无法替代生产级 CLI/IDE。",
    "evidence": "提出 ACI 理念并开源 SWE-agent，一手把「自动修 GitHub Issue」推成全行业主赛道。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "github",
      "label": "GitHub · SWE-agent/SWE-agent 官方开源仓",
      "url": "https://github.com/SWE-agent/SWE-agent"
    }
  },
  {
    "entityId": "openhands",
    "name": "OpenHands（原 OpenDevin）",
    "short": "OpenHands",
    "track": "harness",
    "tier": "top",
    "tierLabel": "顶级",
    "score": 81.4,
    "oneLiner": "开源版 Devin 没停留在蹭热点，真熬成了全行业评测和沙盒执行的公共底座。",
    "opposition": "容器化启动资源偏重，轻量修小 Bug 不如纯本地终端利落。",
    "evidence": "开源沙盒编程 Agent 公共底座，把容器、终端、浏览器与评测放进同一可复现平台。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "github",
      "label": "GitHub · All-Hands-AI/OpenHands 官方开源仓",
      "url": "https://github.com/All-Hands-AI/OpenHands"
    }
  },
  {
    "entityId": "cursor",
    "name": "Cursor",
    "short": "Cursor",
    "track": "ide",
    "tier": "hammer",
    "tierLabel": "夯",
    "score": 78.4,
    "oneLiner": "骂完账单手还是续费，但 200 刀买回来 27 个第三方模型全弹周额度墙。",
    "opposition": "200 刀 Ultra 实测 27/31 第三方模型被周额度墙拦截，默认 8 个 MCP 拖慢 24 秒冷启。",
    "evidence": "年化超 10 亿美元 IDE 龙头。实测 Ultra 套餐 27/31 第三方模型遭周额度墙拦截，反倒是 Auto 拿 9/9 满分。",
    "hasSelfTest": true,
    "source": {
      "sourceType": "official",
      "label": "Cursor · Past, Present, and Future ($1B ARR)",
      "url": "https://cursor.com/blog/series-d"
    }
  },
  {
    "entityId": "windsurf",
    "name": "Windsurf（现并入 Devin Desktop）",
    "short": "Windsurf",
    "track": "ide",
    "tier": "drag",
    "tierLabel": "拉完了",
    "score": 58,
    "oneLiner": "老板拿 24 亿去谷歌，二号员工分到 1%，接盘三周就开始发离职大礼包。",
    "opposition": "72 小时经历卖壳挖空与三周劝退，原二号员工期权缩水至 1% 击穿信任。",
    "evidence": "72 小时经历 OpenAI 谈崩、Google 24 亿挖空、Cognition 接壳三连反转，三周后即劝退员工。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "official",
      "label": "Cognition · 收购 Windsurf 剩余资产公告 (2025-07-14)",
      "url": "https://cognition.ai/blog/windsurf"
    }
  },
  {
    "entityId": "trae",
    "name": "字节跳动 Trae",
    "short": "Trae",
    "track": "ide",
    "tier": "watch",
    "tierLabel": "NPC",
    "score": 66.5,
    "oneLiner": "免费送你模型额度写代码，顺手在后台开 30 个进程往海外域名打招呼。",
    "opposition": "关掉遥测开关仍向海外域名发包且常驻 30+ 进程，触发大量企业防火墙封禁。",
    "evidence": "靠免费顶级模型拉新，但遭 954 赞 HN 抓包实锤关闭遥测仍发包、空闲常驻 30+ 进程。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "github",
      "label": "GitHub · segmentationf4u1t/trae_telemetry_research (抓包实锤)",
      "url": "https://github.com/segmentationf4u1t/trae_telemetry_research"
    }
  },
  {
    "entityId": "zed-ai",
    "name": "Zed AI",
    "short": "Zed AI",
    "track": "ide",
    "tier": "top",
    "tierLabel": "顶级",
    "score": 82.5,
    "oneLiner": "受够 Electron 吃光 8G 内存的人，最后都跑来 Rust 编辑器里借 ACP 插外部 Agent。",
    "opposition": "长尾插件生态不如 VS Code 阵营丰富，内置自主 Agent 声量偏小。",
    "evidence": "纯 Rust 极速开源编辑器，联合 JetBrains 推动 ACP 协议打通外部 Coding Agent 开放互通。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "github",
      "label": "GitHub · zed-industries/zed 官方开源仓库",
      "url": "https://github.com/zed-industries/zed"
    }
  },
  {
    "entityId": "kiro",
    "name": "AWS Kiro",
    "short": "AWS Kiro",
    "track": "ide",
    "tier": "watch",
    "tierLabel": "NPC",
    "score": 64.5,
    "oneLiner": "先写 Spec 再写码的理念挺正经，收费表一公布先把开发者钱包吓跑了。",
    "opposition": "拆分双额度计费被外媒骂成钱包毁灭惨案，小改动走重流程略显繁琐。",
    "evidence": "主打先写 Spec 再写码的规格驱动 IDE，但 2025 年 8 月新定价被媒体群嘲成「钱包毁灭惨案」。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "official",
      "label": "AWS · Kiro Spec-Driven IDE 官网",
      "url": "https://kiro.dev/"
    }
  },
  {
    "entityId": "github-copilot",
    "name": "GitHub Copilot",
    "short": "GitHub Copilot",
    "track": "ide",
    "tier": "hammer",
    "tierLabel": "夯",
    "score": 83,
    "oneLiner": "教会全世界按 Tab 的老干部，没它不行，有它又总想偷偷切去终端卷新玩具。",
    "opposition": "大厂节奏保守，深度多文件 Agent 锋芒长期慢于创业新贵半拍。",
    "evidence": "教会全行业按 Tab 的老大哥，约 80% GitHub 新人首周启用，2025 年补齐异步 Coding Agent。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "official",
      "label": "GitHub Octoverse 2025 · 约 80% 新开发者首周使用 Copilot",
      "url": "https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/"
    }
  },
  {
    "entityId": "continue-ide",
    "name": "Continue（开源 IDE 助手）",
    "short": "Continue",
    "track": "ide",
    "tier": "solid",
    "tierLabel": "人上人",
    "score": 76.5,
    "oneLiner": "没那么炫酷，但公司内网断网跑本地 Qwen 补全时，你第一个想起来的还是它。",
    "opposition": "重度自主编排能力偏弱，开箱惊艳感不如一体化商业 IDE。",
    "evidence": "横跨 VS Code 与 JetBrains 的老牌开源中立插件，内网自托管本地模型的稳妥底座。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "github",
      "label": "GitHub · continuedev/continue 官方开源仓",
      "url": "https://github.com/continuedev/continue"
    }
  },
  {
    "entityId": "commontraces",
    "name": "CommonTraces（CC0 共享轨迹池）",
    "short": "CommonTraces",
    "track": "infra",
    "tier": "top",
    "tierLabel": "顶级",
    "score": 79.5,
    "oneLiner": "别光嘴上喊退订，把脱敏干活轨迹按 CC0 捐出来喂大开源模型更狠。",
    "opposition": "项目仍在起步，数据规模、去重质量与自动脱敏覆盖率都有待检验。",
    "evidence": "提供本地密钥脱敏 CLI 和匿名发布选项，以 CC0 开放真实编码 Agent 交互轨迹。倡议文与站点于 2026-12-21 在 HN 引发讨论。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "official",
      "label": "CommonTraces · commontraces.org 官方网站 (CC0)",
      "url": "https://commontraces.org/"
    }
  },
  {
    "entityId": "mcp",
    "name": "MCP 协议生态（Model Context Protocol）",
    "short": "MCP 协议",
    "track": "infra",
    "tier": "hammer",
    "tierLabel": "夯",
    "score": 79.6,
    "oneLiner": "给全行业发了个 AI 界 USB-C，结果插座比电器还多，还顺手标准化了投毒和 24 秒开机税。",
    "opposition": "Tool Poisoning 高能模型中招率超 60%，挂载 8 个远程插件直接多等 24 秒冷启。",
    "evidence": "破万公共服务器、9.28 万星成为事实标准；但 Tool Poisoning 投毒与 24 秒冷启握手税痛点突出。",
    "hasSelfTest": true,
    "source": {
      "sourceType": "official",
      "label": "Anthropic · 捐赠 MCP 建立 Linux 基金会 AAIF (2025-12-09)",
      "url": "https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation"
    }
  },
  {
    "entityId": "openrouter",
    "name": "OpenRouter",
    "short": "OpenRouter",
    "track": "infra",
    "tier": "hammer",
    "tierLabel": "夯",
    "score": 87.5,
    "oneLiner": "厂商吹牛看海报，真有没有人掏钱调用，直接翻 OpenRouter 排行榜就现形。",
    "opposition": "免费匿名马甲模型易刷出短期榜单脉冲，看份额必须过滤免费流量。",
    "evidence": "统一全网数百模型的路由枢纽，公开透明定价 API 与真实 Token 排名成为行业照妖镜。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "openrouter",
      "label": "OpenRouter · Rankings 全球 Token 消耗与市场份额实时榜",
      "url": "https://openrouter.ai/rankings"
    }
  },
  {
    "entityId": "huggingface",
    "name": "Hugging Face",
    "short": "Hugging Face",
    "track": "infra",
    "tier": "hammer",
    "tierLabel": "夯",
    "score": 89.5,
    "oneLiner": "开源模型界唯一真 GitHub，模型真火还是买水军，看 Model Card 下载量一眼穿帮。",
    "opposition": "社区微调权重鱼龙混杂，套壳改名模型仍需结合论文与官方组织核验。",
    "evidence": "全球开源模型权重与论文分发总枢纽，DeepSeek、Qwen、Kimi、GLM、Mistral 集体落户的主场。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "huggingface",
      "label": "HuggingFace · Model Hub 全球开源权重总库",
      "url": "https://huggingface.co/models"
    }
  },
  {
    "entityId": "browser-use",
    "name": "Browser Use",
    "short": "Browser Use",
    "track": "infra",
    "tier": "top",
    "tierLabel": "顶级",
    "score": 75.2,
    "oneLiner": "演示里丝滑订机票、开源揽 12 万星，真跑生产卡在 Cookie 弹窗点三分钟。",
    "opposition": "Online-Mind2Web 实测揭露真实复杂网站与 2FA 场景成功率骤降。",
    "evidence": "12.3 万星开源 Web Agent 龙头与 1,700 万美元融资；但学术论文戳穿 WebVoyager 89% 刷分幻觉。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "github",
      "label": "GitHub · browser-use/browser-use (123.3k Stars)",
      "url": "https://github.com/browser-use/browser-use"
    }
  },
  {
    "entityId": "perplexity",
    "name": "Perplexity",
    "short": "Perplexity",
    "track": "infra",
    "tier": "watch",
    "tierLabel": "NPC",
    "score": 64.8,
    "oneLiner": "荒岛测试站没外链还贴满禁入封条，它照样换套 Chrome 皮肤翻进去背课文。",
    "opposition": "遭 Cloudflare 隔离域抓包绕过 robots.txt，正面临多家出版商与 Reddit 诉讼。",
    "evidence": "实时引用搜索标杆，但遭 Cloudflare 1,315 赞报告实锤伪装 Chrome 绕过 robots.txt 并被多方起诉。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "commentary",
      "label": "Cloudflare 官方调查 · Perplexity 隐身爬虫实锤 (2025-08-04)",
      "url": "https://blog.cloudflare.com/perplexity-is-using-stealth-undeclared-crawlers-to-evade-website-no-crawl-directives/"
    }
  },
  {
    "entityId": "vercel-v0",
    "name": "Vercel v0 & Web Guidelines",
    "short": "Vercel v0",
    "track": "infra",
    "tier": "top",
    "tierLabel": "顶级",
    "score": 80.8,
    "oneLiner": "全网一半长得一模一样的 shadcn 卡片站都怪它，偏偏人家官方指南又写得最懂高级克制。",
    "opposition": "低约束生成页高度同质化成全网撞衫的 shadcn 模板味，深度绑定自家生态。",
    "evidence": "开创对话生成可预览 React UI 与开源 AI SDK，一边输出前端品味指南，一边造出全网最脸熟的 shadcn 模板味。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "official",
      "label": "Vercel · Web Interface Guidelines 官方前端设计准则",
      "url": "https://vercel.com/design/guidelines"
    }
  },
  {
    "entityId": "lmarena",
    "name": "LMArena（原 LMSYS Chatbot Arena）",
    "short": "LMArena",
    "track": "infra",
    "tier": "top",
    "tierLabel": "顶级",
    "score": 79.5,
    "oneLiner": "本来是最难刷分的真人盲测裁判，结果厂商发现多发几个表情包和长段落照样能骗赞。",
    "opposition": "众包短对话投票天然偏爱嘴甜长文与表情包，难以替代真实仓库工程评测。",
    "evidence": "开创匿名双盲 Elo 盲测标杆，但 2025 年遭 Llama 4 特供版钻空子后被迫收紧透明规则。",
    "hasSelfTest": false,
    "source": {
      "sourceType": "benchmark",
      "label": "LMArena · 官方双盲 Elo 与 Style Control 榜单",
      "url": "https://lmarena.ai/"
    }
  }
];

export const DUEL_PRESETS = [
  {
    "a": "claude-5-6",
    "b": "deepseek-v4-1-flash-1214",
    "track": "model",
    "title": "Claude 5.6 vs DS-V4.1-Flash-1214：四刀护栏误杀王对阵一毛五 MIT 开源"
  },
  {
    "a": "deepseek-v4-1-flash-1214",
    "b": "minimax-m4",
    "track": "model",
    "title": "DS V4.1 Flash 1214 vs MiniMax M4：MIT 真开源并行工具 vs 一周暂停开源价格战"
  },
  {
    "a": "deepseek-v4-1-flash-1214",
    "b": "gpt-6-2",
    "track": "model",
    "title": "DS V4.1 Flash 1214 vs GPT-6.2：一毛五开源代理单挑四十刀闭源老将"
  },
  {
    "a": "gpt-6-3-astra",
    "b": "gemini-4",
    "track": "model",
    "title": "GPT-6.3 Astra vs Gemini 4：后端施工队对阵四倍耐用审美王"
  },
  {
    "a": "gpt-6-3-astra",
    "b": "claude-fable-opus",
    "track": "model",
    "title": "GPT-6.3 Astra vs Claude Fable 5.2：差 1 分但便宜 4 倍怎么选"
  },
  {
    "a": "deepseek-v4",
    "b": "qwen-3",
    "track": "model",
    "title": "DeepSeek V4 vs Qwen3：峰谷地板价对阵 Apache 2.0 本地基建王"
  },
  {
    "a": "glm-5",
    "b": "kimi-k3",
    "track": "model",
    "title": "GLM-5.4 vs Kimi K3：HN 三连千赞架构派 vs 开源两千赞长程派"
  },
  {
    "a": "codex-cli",
    "b": "claude-code",
    "track": "harness",
    "title": "Codex CLI vs Claude Code：97.85% 缓存耐用 vs 首轮 33k 开销"
  },
  {
    "a": "opencode",
    "b": "pi-agent",
    "track": "harness",
    "title": "OpenCode vs Pi：23 万星全能 BYOK vs 12.6 万星零滤镜极简"
  },
  {
    "a": "cursor",
    "b": "zed-ai",
    "track": "ide",
    "title": "Cursor vs Zed AI：十亿商业 IDE 额度墙 vs 纯 Rust 开放 ACP"
  },
  {
    "a": "mcp",
    "b": "openrouter",
    "track": "infra",
    "title": "MCP vs OpenRouter：统一工具插座 vs 全网模型真金路由"
  }
];
