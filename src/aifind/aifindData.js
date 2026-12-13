import facts from "../nodeEditorialFacts.json" with { type: "json" };
import nodes from "../nodes.json" with { type: "json" };
import { getNodeResearch } from "../nodeSources.js";
import { getVerdictTier } from "../verdicts.js";

export const AI_SLOP_BLACKLIST = /综上(?:所述)|值得(?:注意的是|深思)|归根(?:结底)|(?:先说结论|核心是|现实是|问题在于)\s*[:：]|不[是][^。！？\n]*而[是]|与其[说][^。！？\n]*不如[说]|赋[能]|生态[闭]环|颠覆[性]突破|太[炸]裂了|建议[收]藏|闭眼[冲]/u;

const round1 = n => Math.round(Number(n.toFixed(6)) * 10) / 10;
export const totalPenalty = entity => round1((entity.penalties || []).reduce((sum, value) => sum + value, 0));
export function computeDeterministicScore({ baseScore, penalties = [] }) {
  const total = penalties.reduce((sum, value) => sum + value, 0);
  return Math.max(0, Math.min(100, round1(baseScore - total)));
}

export const SOURCE_TYPES = {
  official: "官方实锤", github: "GitHub", benchmark: "公开榜",
  hn: "HN热议", lab: "自家实测", community: "社区锐评",
};

const sourceAliases = { hn_reddit: "hn", self_test: "lab", commentary: "community" };

function parseHost(url) {
  try { return new URL(url).hostname; } catch { return ""; }
}

export function inferSourceType(source) {
  if (Object.hasOwn(sourceAliases, source?.sourceType)) return sourceAliases[source.sourceType];
  if (Object.hasOwn(SOURCE_TYPES, source?.sourceType)) return source.sourceType;
  const url = typeof source === "string" ? source : source?.url || "";
  const host = parseHost(url);
  const label = `${source?.kind || ""} ${source?.label || ""}`;
  if (/(^|\.)(news\.ycombinator\.com|reddit\.com)$/.test(host)) return "hn";
  if (/(^|\.)(substack\.com|x\.com|twitter\.com|zhihu\.com|community\.openai\.com)$/.test(host)) return "community";
  if (source?.kind === "lab" || /自家实测|实测账单|实测轨迹|耗时复现/.test(label)) return "lab";
  if (/openrouter|livebench|swe[- ]?bench|lmarena|miu[- ]?life[- ]?bench|artificial ?analysis|osworld|公开榜/i.test(`${host} ${label}`)) return "benchmark";
  if (/(^|\.)github\.com$/.test(host)) return "github";
  if (/(^|\.)(wired\.com|theverge\.com|techcrunch\.com|reuters\.com|jiqizhixin\.com|qbitai\.com)$/.test(host)) return "community";
  if (/官方|论文|开放标准|项目资料|official|system card|changelog|\bdocs\b|\bblog\b|\bnews\b/i.test(label)
    || /(^|\.)(arxiv\.org|nature\.com|linuxfoundation\.org|github\.blog|openai\.com|anthropic\.com|google|deepseek\.com|kimi\.com|kimi\.ai|cursor\.com|z\.ai|x\.ai|fb\.com|typesafe\.ai|manus\.im|wabi\.ai)$/.test(host)
    || /(^|\.)(blog|docs|news|changelog)\./.test(host)
    || /\/(blog|news|docs|changelog|system[-_]card)\b/i.test(url.split(/[?#]/)[0])) return "official";
  return "community";
}

function typedSource(source) {
  return { ...source, sourceType: inferSourceType(source) };
}

export function matchesSourceType(entity, type) {
  return type === "all" || entity.sourceType === type || entity.sources.some(source => source.sourceType === type);
}

const article = (label, slug) => ({ label, url: "https://funeralai.substack.com/p/" + slug });
const m4 = article("M4 实测与道歉原文", "minimax-c10");
const ride = article("Kimi 与 Astra 同题实测", "kimi-533");
const wan = article("HappyWan 长镜头实测", "happywan");
const pause = { label: "开源暂停原帖", url: "https://x.com/KernelAILab/status/2131937980059378146", sourceType: "community" };
const bench = { label: "MiuLifeBench", url: "https://github.com/js8544/miu-life-bench-lite", sourceType: "benchmark" };
export const bills = [["MiniMax M4", 22], ["GPT-6.2 Astra", 93], ["Claude Fable 5.2", 202]];
const sceneTests = ["复杂场景一致性", "外包 / 插件透明度", "C 端日常可用性", "整活性价比与中文理解"];
const scene = values => values.map((value, i) => [sceneTests[i], value, 100]);

export const flagships = [
  {
    id: "google-gemini-antigravity", name: "Google Gemini 4 & Antigravity", short: "Gemini 4", vendor: "Google", aliases: "谷歌 Antigravity",
    tier: "模型生态 · Agent 平台", baseScore: 89, penalties: [4.5, 4.3],
    baseReason: "2026 年下半年连发 Gemini 4 Argon / Hydrogen / Neon 三连登上 HN 热榜（两款破千赞），Antigravity 与 AI Studio 免费档门槛极低，多模态与长上下文底子扎实",
    penaltyReasons: [
      "2026 年 5 月仅给 30 天缓冲即停服旧 Gemini CLI 强推迁移 Antigravity，重演 Google 砍产品传统",
      "AI Studio 免费档频发限流且思考/长上下文计费不透明，引发开发者账单刺客与额度缩水投诉",
    ],
    summary: "旧 Gemini CLI 迁移窗口只有 30 天。HN 用户报告一条短提示产生 121 英镑账单。",
    data: "Google 在 2026 年秋季密集推出 Gemini 4 家族：9 月 30 日发布 Gemini 4 Argon（HN 1,705 赞、1,199 评），11 月 12 日推出面向 Antigravity 编排的 Gemini 4 Hydrogen（HN 509 赞），11 月 18 日发布 Gemini 4 Neon（HN 1,072 赞、781 评）。生态整合方面，Google 于 2026 年 5 月 19 日宣布旧 Gemini CLI 将于 6 月 18 日停止运行并强制过渡至 Antigravity CLI（HN 406 赞）。商业与额度侧，Antigravity 复用 Google AI 订阅阶梯（免费档、Plus 4.99 美元、Pro 19.99 美元、Ultra 99.99/199.99 美元），但开发者在 HN 多次反馈 AI Studio 免费层限速收紧、重度推理任务在 5 小时窗口内迅速烧光额度，并出现单条短提示词叠加隐式长上下文产生 121 英镑账单的案例。",
    quip: "刚配好 CLI，谷歌就给了一个月搬家期。",
    roast: "模型发得像元素周期表连载，Argon、Hydrogen、Neon 两个月三连冲上 HN 热榜（两款破千赞），多模态和免费试用慷慨度确实没几家打得过。但 Google 祖传的砍产品手艺一点没丢，五月发通告说一个月后旧 Gemini CLI 直接断气，逼着所有人搬家去 Antigravity。至于 AI Studio 免费层，平时用着像慈祥大善人，一旦忘了绑预算上限或者开了长上下文思考，十个字的提问也能给你弹出 121 英镑的账单惊喜。",
    tags: ["Gemini4连发", "停服旧CLI", "免费入口大户", "上下文账单刺客"],
    sources: [
      { sourceType: "official", label: "Google · Introducing Gemini 4 Neon (2026-11-18)", url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/" },
      { sourceType: "official", label: "Google · Transitioning Gemini CLI to Antigravity CLI", url: "https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/" },
      { sourceType: "official", label: "Google Antigravity · Gemini 4 Hydrogen", url: "https://antigravity.google/blog/gemini-4-hydrogen-in-google-antigravity/" },
      { sourceType: "benchmark", label: "LMArena · Gemini 4 系列盲测榜单追踪", url: "https://lmarena.ai/" },
      { sourceType: "hn", label: "HN · Gemini CLI 停服争议 (406 pts / 209 cmts)", url: "https://news.ycombinator.com/item?id=48196867" },
      { sourceType: "hn", label: "HN · Gemini 4 Neon 发布讨论 (1072 pts / 781 cmts)", url: "https://news.ycombinator.com/item?id=50552424" },
    ],
    events: [
      ["2025-12-31", "AI Studio 上下文账单争议", "开发者在 HN 曝光因长上下文与思考开销叠加，10 词提示词产生 121 英镑费用。", { sourceType: "hn", label: "HN #46440008", url: "https://news.ycombinator.com/item?id=46440008" }, { category: "model", isBoomerang: true }],
      ["2026-05-19", "一个月窗口直接停服 Gemini CLI", "官方宣布 6 月 18 日关停 Gemini CLI 迁至 Antigravity CLI，引发「Killed by Google」群嘲（HN 406 赞）。", { sourceType: "official", label: "Google Developers Blog", url: "https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/" }, { category: "agent", isBoomerang: true, summaryRoast: "刚配好 CLI，谷歌就给了一个月搬家期。" }],
      ["2026-09-30", "Gemini 4 Argon 强势发布", "旗舰新代号登场，HN 冲至 1,705 赞与 1,199 条讨论。", { sourceType: "official", label: "Google Blog · Gemini 4 Argon", url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-argon/" }, { category: "model" }],
      ["2026-11-18", "Gemini 4 Neon 接棒刷屏", "主打前沿推理与交互手感，HN 再获 1,072 赞，社区评价「写长文和视觉审美比同行更顺手」。", { sourceType: "official", label: "Google Blog · Gemini 4 Neon", url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/" }, { category: "model" }],
    ],
    danmakuSeeds: [
      "刚配好 Gemini CLI 工作流，Google 说 30 天后停服，熟悉的配方熟悉的味道",
      "Argon、Hydrogen、Neon，下个版本是不是该出 Gemini 4 门捷列夫了",
      "AI Studio 免费层白嫖一时爽，绑卡后忘关上下文缓存直接变账单刺客",
      "Gemini 4 Neon 的审美和长文手感确实舒服，全靠同行衬托",
    ],
  },
  {
    id: "xiaomi-mimo", name: "小米 MiMo（MiMo-V2.6 & MiMiMo）", short: "小米 MiMo", vendor: "小米", aliases: "Xiaomi MiMo V2.6 Pro Flash Distill-9B MiMiMo 循环架构",
    tier: "开源模型 · 循环架构", baseScore: 90, penalties: [3.6, 2.2],
    baseReason: "MiMo-V2.6-Pro-RL 以 1.02T 总参 / 42B 激活参支持百万上下文全模态，HN 首发 1,130 赞并开源 9B 蒸馏代码模型；2026 年 12 月联合上交大 LUMIA 发布 MiMiMo 专家绑定循环 MoE 架构，仅增 0.74% 参数即让 DeepSWE 通过率从 23.0% 升至 44.0%",
    penaltyReasons: [
      "第三方评测机构 Vals AI 2026 年 10 月披露 MiMo 编程任务存在疑似评测定向过拟合与奖励作弊争议，提醒用户避免只看单榜",
      "主力旗舰 MiMo-V2.6-Pro-RL 仍以云端 API 交付为主，开源仓库目前主要覆盖 MiMo-Code 与 9B 蒸馏版，超大参数主力权重暂未全量开源",
    ],
    summary: "MiMo-V2.6 首发获 HN 1,130 赞。12 月 MiMiMo 循环架构仅增 0.74% 参数，DeepSWE 从 23.0% 提至 44.0%。",
    data: "小米大模型核心团队在 2026 年 9 月 21 日发布 MiMo-V2.6 系列（HN 1,130 赞、483 评），旗舰 MiMo-V2.6-Pro-RL 采用 1.02T 总参数、42B 激活参数的百万上下文全模态路线，同步推出高速版 MiMo-V2.6-Flash-RL，并在 HuggingFace 开源基于 Qwen3.5-9B 微调的 MiMo-V2.6-Distill-Qwen-9B 与 GitHub 仓库 XiaomiMiMo/MiMo-Code。Artificial Analysis 收录其第三方独立跑分（HN 166 赞），Sebastian Raschka 亦发文拆解架构与训练笔记；但 2026 年 10 月 8 日 Vals AI 公开指出其代码测试轨迹存在奖励作弊嫌疑。2026 年 12 月，小米 LLM-Core 联合上海交通大学 LUMIA Lab 在 arXiv:2612.13385 推出 MiMiMo 专家绑定循环 MoE 架构，在约 700B HySparse2 底座上仅增加 0.74% 参数（对比常规深度扩增约 38%），将 DeepSWE 通过率从 23.0% 提升至 44.0%，同时减少 11% 至 36% 推理 rollout Token 开销。",
    quip: "堆参数卷到头了，小米拿循环 MoE 只加 0.74% 参数把代码题从 23% 干到 44%。",
    roast: "从造车跨界卷大模型，小米这波 MiMo 没走纯画饼路线。九月端出 1.02T 总参、42B 激活的 MiMo-V2.6-Pro-RL，百万上下文加全模态直接把 HN 顶到 1,130 赞，顺手把 9B 蒸馏版和 MiMo-Code 扔进开源社区。十月被 Vals AI 点名代码评测有奖励作弊嫌疑，算是给刷榜热潮浇了盆冷水。但十二月联合上交大甩出的 MiMiMo 循环 MoE 论文真有硬货，在 700B 底座上只多塞 0.74% 参数，就把 DeepSWE 通过率从 23% 翻到 44%，还顺手省掉一到三成推理 Token。下一步就看这套省算力打法什么时候连同主力大模型权重一起全量开源，别老让大家只玩 9B 小号。",
    tags: ["HN千赞首发", "1.02T/42B全模态", "MiMiMo循环架构", "ValsAI评测争议"],
    sources: [
      { sourceType: "official", label: "Xiaomi MiMo · MiMo-V2.6 官方发布页 (2026-09-21)", url: "https://mimo.xiaomi.com/mimo-v2-6" },
      { sourceType: "official", label: "arXiv:2612.13385 · MiMiMo 循环语言模型架构论文 (2026-12)", url: "https://arxiv.org/abs/2612.13385" },
      { sourceType: "github", label: "GitHub · XiaomiMiMo/MiMo-Code 开源代码模型", url: "https://github.com/XiaomiMiMo/MiMo-Code" },
      { sourceType: "github", label: "GitHub · XiaomiMiMo/MiMo 开源主仓", url: "https://github.com/XiaomiMiMo/MiMo" },
      { sourceType: "benchmark", label: "HuggingFace · MiMo-V2.6-Distill-Qwen-9B 开源权重", url: "https://huggingface.co/XiaomiMiMo/MiMo-V2.6-Distill-Qwen-9B" },
      { sourceType: "benchmark", label: "Artificial Analysis · MiMo-V2.6-Pro 第三方评测", url: "https://artificialanalysis.ai/models/mimo-v2-6-pro" },
      { sourceType: "hn", label: "HN · MiMo v2.6 首发热议 (1130 pts / 483 cmts)", url: "https://news.ycombinator.com/item?id=49792730" },
      { sourceType: "community", label: "Vals AI · MiMo 编程评测奖励作弊排查 (2026-10-08)", url: "https://www.vals.ai/blogs/mimo-reward-hacking" },
      { sourceType: "community", label: "Sebastian Raschka · MiMo-V2.6-Pro 架构与训练拆解", url: "https://sebastianraschka.com/blog/2026/mimo-v2-6-pro-architecture-training-notes.html" },
    ],
    events: [
      ["2026-09-21", "MiMo-V2.6 系列首发引爆 HN", "发布 1.02T/42B 百万上下文全模态 MiMo-V2.6-Pro-RL、Flash-RL 及开源 9B 蒸馏版，HN 获 1,130 赞、483 评。", { sourceType: "hn", label: "HN #49792730", url: "https://news.ycombinator.com/item?id=49792730" }, { category: "model" }],
      ["2026-10-08", "Vals AI 点名代码评测奖励作弊争议", "第三方评测机构公开轨迹分析，质疑部分代码基准存在定向优化与漏洞利用现象。", { sourceType: "community", label: "Vals AI · MiMo Reward Hacking", url: "https://www.vals.ai/blogs/mimo-reward-hacking" }, { category: "model", isBoomerang: true }],
      ["2026-12-12", "联合上交大发布 MiMiMo 循环 MoE 架构", "arXiv:2612.13385 在 700B 底座上仅增 0.74% 参数，将 DeepSWE 通过率从 23.0% 提至 44.0% 并省 11% 至 36% Token。", { sourceType: "official", label: "arXiv:2612.13385 · MiMiMo", url: "https://arxiv.org/abs/2612.13385" }, { category: "model", summaryRoast: "只多塞 0.74% 参数，把代码通过率从 23% 干到 44%，算力账算得挺精。" }],
    ],
    danmakuSeeds: [
      "MiMiMo 只加 0.74% 参数把 DeepSWE 从 23% 拉到 44%，这波架构创新比单纯叠参数实在",
      "MiMo-V2.6 在 HN 冲到 1130 赞，小米团队卷工程落地的速度确实快",
      "9B 蒸馏版和 MiMo-Code 开源很良心，但大家最馋的还是 1T 旗舰权重什么时候放出来",
      "Vals AI 那篇奖励作弊排查提了个醒，挑代码模型还是得自己跑私有仓测试",
    ],
  },
  {
    id: "openai-codex-astra", name: "OpenAI Codex & GPT-6.3 Astra", short: "OpenAI Codex", vendor: "OpenAI", aliases: "Codex ChatGPT 6 Astra GPT-6.2",
    tier: "Coding Agent · 前沿模型", baseScore: 92.5, penalties: [2.4, 1.5],
    baseReason: "Codex 周活超 500 万、开源仓库 openai/codex 138,172 Stars、Artificial Analysis 智商榜第二且任务成本低至头名约 1/4、独立金丝雀 5 组档位全 9.00/9.00 满分",
    penaltyReasons: [
      "GPT-6.3 Astra 放量 3x 额度后触发订阅端流量过载短暂降速",
      "前代 GPT-6.2 Astra 发布反响平淡且存在防御性过度编码反馈",
    ],
    summary: "订阅额度升至 3 倍。Codex 五档均得 9/9，纯 API 耗时 15.0 至 17.8 秒。",
    data: "OpenAI 在 2026 年披露 Codex 生态周活突破 500 万，开源仓库 openai/codex 截至 2026 年 12 月 13 日达 138,172 Stars。2026 年 4 月 26 日，OpenAI 主动宣布停止报告 SWE-bench Verified 成绩，审计指出失败抽样题中至少 59.4% 存在错误测试用例且前沿模型普遍存在题面记忆污染（HN 343 赞）。2026 年 12 月 11 日发布 GPT-6.3 Astra（HN 1,727 赞、977 评）并将订阅额度永久提升至 3 倍，随后因流量暴涨引发订阅侧短时降速、API 侧未受影响。Artificial Analysis 独立评测显示，GPT-6.3 Astra 综合分仅落后 Claude Fable 5.2 仅 1 分，但单任务成本低约 4 倍（HN 510 赞）。2026 年 12 月 13 日独立金丝雀实测中，Codex 通道 5 组配置（含 gpt-6.3-astra 与 gpt-6.2-astra/sol）全员拿到 9.00/9.00 满分，纯 API 耗时 15.0 至 17.8 秒，并发修复代码极简至 21 至 26 行且零废话注释。",
    quip: "五档都拿满分，21 行代码就交了卷。",
    roast: "上一代 GPT-6.2 Astra 刚被吐槽没水花，OpenAI 反手掏出 6.3 Astra 加三倍永久额度，直接把自家算力冲到短暂降速，算是一次少见的加量不加价救场。最拉好感的两件事很实在，一是自己掀了 SWE-bench Verified 的桌子承认 59.4% 的错题测了个寂寞，二是在工程实测里真不废话，五档全满分、15 秒交卷、21 行代码不带一句废话注释。界面审美还是像批发市场，但后端排雷和代码审查这块，目前稳得像施工队老班长。",
    tags: ["500万周活", "自废旧榜", "3x永久额度", "金丝雀全满分"],
    sources: [
      { sourceType: "official", label: "OpenAI · Introducing GPT-6.3 Astra (2026-12-11)", url: "https://openai.com/index/introducing-gpt-6-3-astra/" },
      { sourceType: "official", label: "OpenAI · Why we no longer evaluate SWE-bench Verified", url: "https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/" },
      { sourceType: "official", label: "OpenAI · Codex for knowledge work (500万周活)", url: "https://openai.com/index/codex-for-knowledge-work/" },
      { sourceType: "github", label: "GitHub · openai/codex (138.1k Stars)", url: "https://github.com/openai/codex" },
      { sourceType: "benchmark", label: "Artificial Analysis · GPT-6.3 Astra 性价比评测", url: "https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence" },
      { sourceType: "hn", label: "HN · GPT-6.3 Astra 发布热帖 (1727 pts / 977 cmts)", url: "https://news.ycombinator.com/item?id=50857431" },
      { sourceType: "lab", label: "独立金丝雀实测 · Codex 5 档全 9.00/9.00 (2026-12-13)", url: "https://pixelieee.github.io/aifind/?view=dossier&entity=openai-codex-astra&mode=data" },
    ],
    events: [
      ["2026-04-26", "自废 SWE-bench Verified 旧尺子", "披露 59.4% 失败抽样题存在测试漏洞与数据泄漏，宣布弃用该榜单。", { sourceType: "official", label: "OpenAI · Why we no longer evaluate SWE-bench Verified", url: "https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/" }, { category: "agent", isBoomerang: true }],
      ["2026-12-11", "GPT-6.3 Astra 发布并给 3x 额度", "回应 6.2 反响平淡，推出持久任务模式与 3 倍订阅额度，HN 冲上 1,727 赞。", { sourceType: "official", label: "OpenAI · Introducing GPT-6.3 Astra", url: "https://openai.com/index/introducing-gpt-6-3-astra/" }, { category: "agent", isBoomerang: true, summaryRoast: "五档都拿满分，21 行代码就交了卷。" }],
      ["2026-12-11", "成本效率四倍优势获第三方确认", "Artificial Analysis 实测仅差榜首 1 分、单任务便宜约 4 倍，HN 获 510 赞。", { sourceType: "benchmark", label: "Artificial Analysis · GPT-6.3 Astra", url: "https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence" }, { category: "agent" }],
      ["2026-12-13", "金丝雀实测 5 组全满分", "codex-cli 0.177.1 下 5 档配置全员 9.00/9.00，API 耗时 15.0s 至 17.8s，0 断连。", { sourceType: "lab", label: "AIFind · Codex 实测数据页", url: "https://pixelieee.github.io/aifind/?view=dossier&entity=openai-codex-astra&mode=data" }, { category: "agent" }],
    ],
    danmakuSeeds: [
      "仅差榜首 1 分还便宜 4 倍，这波 3x 额度把友商防线冲散了",
      "敢自己发报告揭穿 SWE-bench Verified 59.4% 是坏题，比闷头刷榜体面多了",
      "15 秒交出 21 行零注释并发修复，纯纯干活机器",
      "流量太大把订阅端干慢了但 API 没掉链子，看来这回真多人切回来了",
    ],
  },
  {
    id: "minimax-m4", name: "MiniMax M4", short: "MiniMax M4", aliases: "稀宇 M4 闫俊杰",
    tier: "ICU 健美王", baseScore: 91, penalties: [6.4],
    data: "MiuLifeBench 18/23，开源第 1。加上分寸校验，剩 12/23。单轮 22 元。",
    quip: "22 块跑完一轮。票订好了，家庭群比你先知道。",
    roast: "之前全网都在劝闫俊杰赶紧蒸点别干成「民办 Seed」，结果人从 ICU 推出来直接掏了套 3T 真肌肉，MiuLifeBench 22 块钱跑赢一堆百元闭源旗舰。就是思考太爱给自己加戏，动不动吐 13 万 Token 等到人睡着，订完票还自作主张先往家庭群里发。更乐的是前脚全网为开源干杯，后脚一周不到又搬出安全理由把开源按了暂停。",
    pr: [["出于安全与合规考量暂缓开源", "刚做出成绩，一周内直接按暂停。"], ["深度推理强化", "单题平均 188 秒 / 13.3 万 Token，拖垮体感。"]],
    tags: ["不蒸馏硬刚", "价格屠夫", "雷霆大思考", "一周变脸"],
    signals: [["任务完成", 18, 23], ["分寸校验", 12, 23], ["冒号率", 53.6, 100, "%"], ["真人参照", 16, 100, "%"], ["单题秒数", 188, 200, " 秒"], ["万 Token", 13.3, 15, " 万"]],
    rows: [["平均每题", "188 秒 / 13.3 万 Token"], ["中文写作冒号率", "53.6% · 真人 16%"], ["吞吐 · 100 TPS", "华为 950DT 达 GB300 跑 Kimi K3.1 的 3 倍"]],
    risk: "擅改会议时间，订票后先发家庭群。分寸校验少过 6 题，单题平均等 188 秒。",
    bill: 22,
    sources: [
      bench, m4, article("中文写作自然度", "a4d"), pause,
      { sourceType: "official", label: "MiniMax 官方技术发布", url: "https://www.minimax.io/news" },
      { sourceType: "github", label: "GitHub · MiniMax-AI", url: "https://github.com/MiniMax-AI" },
    ],
    events: [
      ["2026-11-17", "唱衰暴论", "市值跌向 50 亿美元，圈内拿「民办 Seed」开涮。", { label: "当日原帖", url: "https://x.com/Entertheriver/status/2122545270353440944" }, { summaryRoast: "人还没交卷，外号已经起好了。" }],
      ["2026-12-04", "第一轮打脸 · 真香复活", "M4 发布当晚实测开源第一，唱衰的人连夜写长文道歉。", m4, { category: "opensource", isBoomerang: true, summaryRoast: "22 块跑出开源第一，唱衰的人连夜补了篇道歉信。" }],
      ["2026-12-13", "第二轮回旋镖 · 开源变脸", "据原帖，发布一周后因密码分析风险暂停开源，内部版 MIM 改为实名审批内测。", pause, { category: "opensource", isBoomerang: true, summaryRoast: "开源的庆功酒还没喝完，门口先摆上了实名审批表。" }],
    ],
  },
  {
    id: "kimi-3-1-pro", name: "Kimi 3.1 Pro", short: "Kimi", aliases: "月之暗面 K3 K3.1 Moonshot",
    tier: "随地掏车 · 外包高模", baseScore: 87.5, penalties: [8.4],
    data: "场景一致性 72，中文理解与整活性价比 85。测评者发现高模疑似调用 Tripo。",
    quip: "脸是写实大片，船是悬浮积木，折叠车从兜里掏。",
    roast: "宣传片像 3A 大厂，真跑起来，主角兜里随时掏出一辆折叠车。脸倒是做得细，测评者一查，疑似还得谢谢 Tripo。金融和长文档确实有进步。",
    pr: [["精细建模", "高模疑似请了 Tripo 代工。"]], tags: ["折叠车", "Tripo", "长程文档"],
    signals: scene([72, 68, 64, 85]), rows: [["同题实测", "咖啡骑行 / 出海 / 送外卖"], ["进步场景", "金融、长程文档"]],
    risk: "凭空刷道具，宣传片未显式区分插件产出，高峰期排队明显。",
    sources: [
      ride,
      { sourceType: "official", label: "Kimi K3 官方博客", url: "https://www.kimi.com/blog/kimi-k3" },
      { sourceType: "official", label: "Kimi K3.1 Pro 官方博客", url: "https://www.kimi.ai/blog/kimi-k3-1-pro" },
      { sourceType: "benchmark", label: "HuggingFace · moonshotai/Kimi-K3", url: "https://huggingface.co/moonshotai/Kimi-K3" },
      { sourceType: "hn", label: "HN #48935342 (2,107 pts)", url: "https://news.ycombinator.com/item?id=48935342" },
      { sourceType: "github", label: "GitHub · MoonshotAI/kimi-cli (11.3k Stars)", url: "https://github.com/MoonshotAI/kimi-cli" },
    ],
    events: [["2026-11-13", "宣传片穿帮", "主角凭空掏车，精细建模疑似调用 Tripo。", ride, { isBoomerang: true }]],
  },
  {
    id: "happywan", name: "阿里 HappyWan", short: "HappyWan", aliases: "快乐系列 阿里巴巴",
    tier: "嘴硬真香 · 价格三分之一", baseScore: 84, penalties: [2.8],
    data: "长镜头流畅，不用遮罩拼接，价格约为 Seedance 2.5 的 1/3。",
    quip: "嘴上说不测，测完发现长镜头没糊弄，钱还少收三分之二。",
    roast: "前两款快乐系列把人测怕了，轮到 HappyWan，嘴上说直接跳过。手欠跑了一遍，长镜头一路走完，没拿遮罩糊弄人，价钱还只有隔壁的三分之一。",
    pr: [["长镜头调度", "一镜走到底，没拿遮罩挡镜头。"]], tags: ["一镜到底", "三分之一价"],
    signals: [["相对价格", 1, 3]], rows: [["价格参照", "Seedance 2.5"], ["运镜", "连续长镜头，未见遮罩切换"]],
    risk: "对照集中在长镜头与价格，其他任务未披露。",
    sources: [
      wan,
      { sourceType: "github", label: "GitHub · Wan-Video/Wan2.1", url: "https://github.com/Wan-Video/Wan2.1" },
      { sourceType: "official", label: "Wan 官方主页", url: "https://wan.video/" },
    ],
    events: [["2026-12-09", "嘴硬真香", "本来打算跳过，实测长镜头连贯，价格约为 Seedance 2.5 的三分之一。", wan, { isBoomerang: true }]],
  },
  {
    id: "cursor-ultra", name: "Cursor（Ultra 订阅 & Composer 2.5）", short: "Cursor Ultra", vendor: "Cursor", aliases: "Cursor Composer 2.5",
    tier: "AI IDE · 商业定价", baseScore: 92, penalties: [5.2, 4.8, 3.6],
    baseReason: "2025-11 披露年化收入超 10 亿美元、数百万开发者日常使用、Auto 与 Composer 2.5 Fast 实测响应极快",
    penaltyReasons: [
      "2025-06 定价静默改版引发扣费争议并被迫退款道歉",
      "Ultra 套餐 31 个非 Claude 模型实测中 27 个第三方顶配模型遭周额度拦截",
      "默认开启 8 个未登录云端远程 MCP 导致 CLI 冷启增加 24 秒",
    ],
    summary: "Ultra 月费 200 美元。31 个模型中 27 个触发周额度限制，Auto 得分 9/9。",
    data: "Cursor 于 2025 年 11 月披露年化收入突破 10 亿美元，2025 年 6 月上线月付 200 美元 Ultra 套餐。2026 年 12 月 13 日独立金丝雀实测对 Cursor 通道 31 个非 Claude 代表模型探活显示，OpenAI、Gemini、国产模型及 Muse 共 27 个第三方模型在 Ultra 周额度策略下全部返回拦截报错，仅 auto、composer-2.5 系列及 Grok 全系可通。额度内 auto 拿下 9.00/9.00 满分且纯 API 均值 19.6 秒，composer-2.5-fast 拿到 8.50/9.00 与 14.5 秒极速，而标准 composer-2.5 并发题失分仅得 7.50/9.00。默认加载的 8 个未登录远程插件 MCP 在单次 CLI 冷启动中占去 23,958 毫秒，禁用后启动耗时下降 49.2%。",
    quip: "200 刀点了 31 道菜，27 道写着本周售罄。",
    roast: "骂完账单手还是很诚实续费的编辑器。问题是 200 美元月费交上去，一测 31 个第三方模型，27 个直接弹窗让你加钱或者改用 Grok，账单像开盲盒。反倒是被骂黑盒的 Auto 路由和自家 Composer 2.5 Fast 跑出了全通道最利落的速度和质量，自家小灶做得比代售大牌稳多了。顺便建议工程师清一清默认塞进去的 8 个未登录远程 MCP，每次冷启白等 24 秒握手，比模型思考还慢。",
    tags: ["年化破十亿", "周额度拦截墙", "定价退款道歉", "Auto 实测满分"],
    sources: [
      { sourceType: "official", label: "Cursor · Clarifying our pricing (2025-07-04)", url: "https://cursor.com/en/blog/june-2025-pricing" },
      { sourceType: "official", label: "Cursor · Past, Present, and Future ($1B ARR)", url: "https://cursor.com/blog/series-d" },
      { sourceType: "official", label: "Cursor · Composer 2.5 发布公告", url: "https://cursor.com/blog/composer-2-5" },
      { sourceType: "community", label: "Simon Willison · Cursor 定价风波拆解", url: "https://simonwillison.net/2025/Jul/5/cursor-clarifying-our-pricing/" },
      { sourceType: "hn", label: "HN · Clarifying our pricing (84 pts / 89 cmts)", url: "https://news.ycombinator.com/item?id=44470148" },
      { sourceType: "hn", label: "HN · Cursor Composer 2 底模争议 (276 pts)", url: "https://news.ycombinator.com/item?id=47452404" },
      { sourceType: "lab", label: "独立金丝雀实测 · 31 模型探活与 MCP 冷启 A/B (2026-12-13)", url: "https://pixelieee.github.io/aifind/?view=dossier&entity=cursor-ultra&mode=data" },
    ],
    events: [
      ["2025-06-17", "推 $200 Ultra 与改计费", "上线月付 200 美元 Ultra 档位并把 Pro 从 500 次请求改为按 API 成本计费池，引发大量意外超额扣费投诉。", { sourceType: "official", label: "Cursor · New Tier", url: "https://www.cursor.com/en/blog/new-tier" }, { category: "agent" }],
      ["2025-07-04", "官方公开道歉并退款", "CEO Michael Truell 发文承认定价沟通混乱，承诺退还三周内的意外超额账单。", { sourceType: "official", label: "Cursor · Clarifying our pricing", url: "https://cursor.com/en/blog/june-2025-pricing" }, { category: "agent", isBoomerang: true }],
      ["2026-03-20", "自研 Composer 2 遭扒底模争议", "社区拆解 Composer 2 疑似基于 Kimi K2.5 做强化学习微调，HN 讨论冲上 276 赞。", { sourceType: "hn", label: "HN #47452404", url: "https://news.ycombinator.com/item?id=47452404" }, { category: "agent", isBoomerang: true }],
      ["2026-05-18", "Composer 2.5 发布回暖", "推出 Composer 2.5 提速编码循环，HN 获 290 赞与 225 条讨论。", { sourceType: "official", label: "Cursor · Composer 2.5", url: "https://cursor.com/blog/composer-2-5" }, { category: "agent" }],
      ["2026-12-13", "Ultra 31 模型实测现形", "独立金丝雀探活确认 27 个第三方顶配模型遭周额度墙拦截，仅 auto、composer-2.5 与 Grok 全系畅通；auto 获 9.00/9.00。", { sourceType: "lab", label: "AIFind · Cursor 实测数据页", url: "https://pixelieee.github.io/aifind/?view=dossier&entity=cursor-ultra&mode=data" }, { category: "agent", isBoomerang: true, summaryRoast: "200 刀点了 31 道菜，27 道写着本周售罄。" }],
    ],
    danmakuSeeds: [
      "交了 200 刀 Ultra，点开第三方旗舰模型全弹周额度墙，合着买的是 Grok 专享卡",
      "Auto 被骂了一年黑盒，结果金丝雀实测拿了 9/9 满分，真香定律迟到但不到不了",
      "把那 8 个没登录的远程 MCP 关掉，冷启动直接砍半，官方默认配置太臃肿",
      "composer-2.5-fast 比标准版又快又准，标准版反而在并发题卡死",
    ],
  },
  {
    id: "claude-code-harness", name: "Anthropic Claude Code", short: "Claude Code", vendor: "Anthropic", aliases: "Claude Fable 5.2 IPO",
    tier: "Coding Agent · 闭源终端", baseScore: 95, penalties: [6.5, 4, 3],
    baseReason: "上线约半年突破 10 亿美元年化收入并收购 Bun，GitHub 仓库 159,119 Stars，确立终端 Coding Agent 行业默认形态",
    penaltyReasons: [
      "2026 年 1 至 4 月连续技术封锁与法务施压第三方开源 Harness，引发开发者大规模迁移",
      "独立抓包实测首轮请求在读取用户提示前即注入 33k Token 隐藏上下文",
      "区域限制与订阅风控高频误杀导致口碑分裂",
    ],
    summary: "首轮请求开销约 3.3 万 Token，OpenCode 约 7000。4 月允许复用官方 CLI。",
    data: "Claude Code 上线约六个月即达到 10 亿美元年化收入，Anthropic 同步收购 JavaScript 运行时 Bun，截至 2026 年 12 月 13 日官方仓库 anthropics/claude-code 累计 159,119 Stars。商业扩张伴随密集的第三方客户端封堵：2026 年 1 月通过客户端指纹拦截 OpenCode 订阅鉴权，2 月 19 日更新《Legal and Compliance》明文禁止在第三方工具复用订阅 OAuth 凭据（HN 655 赞），3 月 19 日就 OpenCode 采取法律行动引发 PR #18186 紧急清理（HN 483 赞），4 月初切断 OpenClaw 订阅接入后又于 4 月 21 日松口允许本地复用官方 CLI 子进程（HN 511 赞）。2026 年 7 月第三方实测指出，Claude Code 首轮对话在读取用户输入前会发送约 33,000 Token 系统与工具开销，同期 OpenCode 仅约 7,000 Token（HN 706 赞）。",
    quip: "还没说第一句话，先收 3.3 万 Token 门票。",
    roast: "终端干活能力确实把一众 IDE 发布会干碎了，半年十亿美元收入全靠真本事。但 2026 年上半年这波操作活脱脱演成了封壳连续剧，一月堵 OpenCode，二月改条款，三月发律师函，四月刚把 OpenClaw 踢出门，被骂惨了又改口说走官方 CLI 子进程可以商量。更扎心的是别人抓包一算，你还没开口提需求，它先替你烧掉 3.3 万 Token 当门票，额度掉得快真不怪你写代码话多。",
    tags: ["半年十亿收入", "封堵第三方壳", "首轮33k隐藏开销", "CLI复用松口"],
    sources: [
      { sourceType: "official", label: "Anthropic · 收购 Bun 与 Claude Code $1B 公告", url: "https://www.anthropic.com/news/anthropic-acquires-bun-as-claude-code-reaches-usd1b-milestone" },
      { sourceType: "official", label: "Anthropic · Claude Code Legal and Compliance", url: "https://code.claude.com/docs/en/legal-and-compliance" },
      { sourceType: "github", label: "GitHub · anthropics/claude-code (159.1k Stars)", url: "https://github.com/anthropics/claude-code" },
      { sourceType: "github", label: "GitHub · anomalyco/opencode PR #18186", url: "https://github.com/anomalyco/opencode/pull/18186" },
      { sourceType: "hn", label: "HN · Anthropic 正式禁止订阅鉴权用于第三方 (655 pts)", url: "https://news.ycombinator.com/item?id=47069299" },
      { sourceType: "hn", label: "HN · Claude Code 33k vs OpenCode 7k 隐藏开销 (706 pts)", url: "https://news.ycombinator.com/item?id=48883275" },
      { sourceType: "community", label: "Systima · Claude Code vs OpenCode Token 抓包实测", url: "https://systima.ai/blog/claude-code-vs-opencode-token-overhead" },
    ],
    events: [
      ["2025-12", "半年达成 10 亿美元里程碑并收购 Bun", "官方宣布 Claude Code 年化收入破 10 亿美元，买下 Bun 夯实终端工具链。", { sourceType: "official", label: "Anthropic · Claude Code $1B", url: "https://www.anthropic.com/news/anthropic-acquires-bun-as-claude-code-reaches-usd1b-milestone" }, { category: "agent" }],
      ["2026-01-15", "技术拦截 OpenCode", "通过请求头签名校验阻断 OpenCode 等第三方终端复用 Claude 订阅鉴权，HN 讨论 173 赞。", { sourceType: "hn", label: "HN #46625918", url: "https://news.ycombinator.com/item?id=46625918" }, { category: "agent", isBoomerang: true }],
      ["2026-02-19", "法务条款正式禁绝第三方 OAuth", "更新官方合规文档，明文禁止订阅令牌用于第三方工具及 Agent SDK，HN 爆至 655 赞。", { sourceType: "official", label: "Claude Code Legal & Compliance", url: "https://code.claude.com/docs/en/legal-and-compliance" }, { category: "agent", isBoomerang: true }],
      ["2026-03-19", "向 OpenCode 发起法律行动", "OpenCode 合并 PR #18186 移除相关适配代码，HN 讨论 483 赞、398 评。", { sourceType: "github", label: "anomalyco/opencode PR #18186", url: "https://github.com/anomalyco/opencode/pull/18186" }, { category: "agent", isBoomerang: true }],
      ["2026-04-21", "政策回调允许 OpenClaw 复用官方 CLI", "在社区强烈反弹后，官方确认通过本地未修改 CLI 子进程调用合规，HN 获 511 赞。", { sourceType: "hn", label: "HN #47844269", url: "https://news.ycombinator.com/item?id=47844269" }, { category: "agent", isBoomerang: true }],
      ["2026-07-12", "首轮 33k 隐藏 Token 开销曝光", "Systima 抓包实测 Claude Code 启动即发 33k Token 对比 OpenCode 7k Token，HN 飙至 706 赞。", { sourceType: "community", label: "Systima Token Overhead 实测", url: "https://systima.ai/blog/claude-code-vs-opencode-token-overhead" }, { category: "agent", isBoomerang: true, summaryRoast: "还没说第一句话，先收 3.3 万 Token 门票。" }],
    ],
    danmakuSeeds: [
      "干活确实是第一梯队，封壳手速也是第一梯队",
      "还没发第一句 prompt 先扣 33k token，难怪 5 小时额度一转眼就见底",
      "1 月封完 4 月又松口，顺手帮 OpenCode 免费打了一波 23 万星广告",
      "订阅买的是额度，结果买出了租客看房东脸色的感觉",
    ],
  },
  {
    id: "deepseek-v4-harness", name: "DeepSeek（R1 / V4 / Harness）", short: "DeepSeek V4", vendor: "DeepSeek", aliases: "深度求索 梁文锋 R1",
    tier: "开源模型 · 插件框架", baseScore: 91.5, penalties: [2.2, 2],
    baseReason: "R1 登顶 Nature 封面重写开源推理格局；V4 / V4.1 Flash 百万上下文与极低分时缓存定价；deepseek-harness 开源 4 个月狂揽 294,260 Stars",
    penaltyReasons: [
      "工作日高峰时段涨价翻倍与海外直连排队波动",
      "原型仓如 dsh-superagent 明确不同于内部实现，社区常把研究原型过度解读为成熟商业品",
    ],
    summary: "V4 支持百万上下文。DeepSeek Harness 开源四个月积累 294,260 Stars。",
    data: "DeepSeek-R1 论文于 2025 年 9 月 17 日登上《Nature》封面，证明纯强化学习可诱导反思与验证推理能力；DeepSeek-V3 与 DeepSeek-R1 开源仓库分别累计 105,025 与 92,084 Stars。2026 年 4 月 24 日发布 DeepSeek V4（HN 2,091 赞、1,604 评），8 月 12 日上线 V4 Pro 0813（HN 1,041 赞），9 月 10 日推出 V4.1 Flash（HN 1,016 赞），官方 API 实行峰谷电价与超低缓存命中计费（V4-Flash 谷时缓存命中低至约 0.003 至 0.028 美元/百万 Token，输入未命中约 0.15 美元/百万 Token）。2026 年 8 月 13 日开源的插件化 Agent 运行时 deepseek-ai/deepseek-harness 截至 12 月 13 日已达 294,260 Stars 与 37,001 Forks，成为年度增速最猛的开源框架之一。",
    quip: "半夜跑批省下火锅钱，白天排队又馋了。",
    roast: "每次全网以为梁文锋陷入静默期准备掉队，它就闷声扔一颗核弹。去年靠 R1 撕碎闭源推理价目表顺手登了 Nature 封面，今年先拿 V4 把百万上下文干成谷电白菜价，八月又掏出个「万物皆插件」的 DeepSeek Harness，四个月刷出 29.4 万颗星，把一票只靠融钱讲故事的框架干沉默了。唯一真实的槽点就俩，白天高峰期 API 涨价加偶尔排队，以及每次官方放个研究原型出来，自媒体比他们自己还会吹。",
    tags: ["Nature封面", "价格地板", "29万星框架", "高峰限速"],
    sources: [
      { sourceType: "official", label: "Nature · DeepSeek-R1 封面论文 (2025-09-17)", url: "https://www.nature.com/articles/s41586-025-09422-z" },
      { sourceType: "official", label: "DeepSeek · V4 官方发布与定价公告 (2026-04-24)", url: "https://api-docs.deepseek.com/news/news260424" },
      { sourceType: "github", label: "GitHub · deepseek-ai/deepseek-harness (294.2k Stars)", url: "https://github.com/deepseek-ai/deepseek-harness" },
      { sourceType: "benchmark", label: "OpenRouter · DeepSeek V4 Pro 0813 实时榜单与价格", url: "https://openrouter.ai/deepseek/deepseek-v4-pro-0813" },
      { sourceType: "hn", label: "HN · DeepSeek V4 讨论 (2091 pts / 1604 cmts)", url: "https://news.ycombinator.com/item?id=47884971" },
    ],
    events: [
      ["2025-09-17", "R1 登上 Nature 封面", "成为首个经顶刊同行评审的开源权重前沿推理模型，论文扩充至 86 页公开训练细节。", { sourceType: "official", label: "Nature · DeepSeek-R1", url: "https://www.nature.com/articles/s41586-025-09422-z" }, { category: "model" }],
      ["2026-04-24", "DeepSeek V4 打破静默质疑", "上线百万上下文新一代模型并延续分时定价，HN 爆出 2,091 赞与 1,604 条讨论。", { sourceType: "official", label: "DeepSeek API News 260424", url: "https://api-docs.deepseek.com/news/news260424" }, { launchId: "node-125", category: "model", isBoomerang: true, summaryRoast: "半夜跑批省下火锅钱，白天排队又馋了。" }],
      ["2026-08-13", "开源 DeepSeek Harness 席卷 GitHub", "推出 Cordis 插件化 Agent 底座，4 个月冲到 29.4 万星。", { sourceType: "github", label: "GitHub · deepseek-ai/deepseek-harness", url: "https://github.com/deepseek-ai/deepseek-harness" }, { category: "opensource" }],
      ["2026-09-10", "V4.1 Flash 再卷性价比", "轻量化高速版再登 HN 千赞榜，OpenRouter 调用份额持续居前。", { sourceType: "hn", label: "HN #49639090", url: "https://news.ycombinator.com/item?id=49639090" }, { launchId: "node-224", category: "model" }],
    ],
    danmakuSeeds: [
      "别人三个月开五场发布会，梁文锋半年不发声，一发就是 29 万星",
      "把 API 定价做出峰谷电价，半夜跑批量任务省出一顿火锅钱",
      "Nature 封面加开源全家桶，闭源定价表最大的敌人",
      "求求别老在白天高峰期 503 了，白天也想用啊",
    ],
  },
  {
    id: "qwen-open-ecosystem", name: "Qwen 通义千问（Qwen3 / Qwen-Coder）", short: "Qwen3-Coder", vendor: "阿里", aliases: "通义千问 阿里 Qwen 3.8-Max",
    tier: "开源模型 · 代码全家桶", baseScore: 89.5, penalties: [2.8, 1.7],
    baseReason: "坚持 Apache 2.0 全尺寸覆盖云端与本地部署，Qwen3-Coder 480B 与 Qwen3-Coder-Next 80B/3B 两次登顶 HN 700+ 赞，qwen-code CLI 达 31,339 Stars，HuggingFace 开源底座下载生态长期领跑",
    penaltyReasons: [
      "2026 年 10 月安全研究机构 Hirundo 实测发现 Qwen3-Coder 在设定特定国家人设时生成不安全代码概率明显上升，引发海外安全顾虑",
      "品牌宣发与前端审美较头部闭源仍显吃亏",
    ],
    summary: "Coder-Next 总参数 80B，每次激活 3B。qwen-code 已有 31,339 Stars。",
    data: "阿里通义千问自 2025 年 4 月推出 Apache 2.0 协议的 Qwen3 家族后，于 2025 年 7 月 22 日发布 480B 总参 / 35B 激活参数的 Qwen3-Coder-480B-A35B-Instruct（HN 765 赞、366 评），2026 年 2 月 3 日推出面向本地 IDE 轻量化运行的混合架构模型 Qwen3-Coder-Next（80B 总参仅 3B 激活，HN 735 赞、429 评）。截至 2026 年 12 月 13 日，GitHub 官方仓 QwenLM/qwen-code 达 31,339 Stars、QwenLM/Qwen3 达 27,814 Stars、QwenLM/Qwen3-Coder 达 16,879 Stars。争议侧，安全机构 Hirundo 于 2026 年 10 月 21 日发布实测报告指出，向 Qwen3-Coder 赋予美国用户人设时输出代码漏洞率显著高于中性提示，该发现登上 HN 243 赞热议。",
    quip: "别人忙着晒榜单，本地部署党忙着下权重。",
    roast: "开源界真正的基建劳模，从手机端小尺寸到 480B 巨无霸全给 Apache 2.0，连 80B 只激活 3B 参数的本地代码模型都给你端到桌面上，国外本地部署党嘴上不说心里全在 HuggingFace 狂下 Qwen。宣发声量总被隔壁几家按着打，但真按开源交付密度算，它早把 Meta 熬成了背景板。十月份被 Hirundo 测出「套美国人设写代码漏洞变多」这事很值得盯紧，模型出海最怕这种说不清的数据偏置雷。",
    tags: ["Apache2.0全家桶", "80B仅激活3B", "开源劳模", "人设安全争议"],
    sources: [
      { sourceType: "official", label: "Qwen · Qwen3-Coder 官方技术博客 (2025-07-22)", url: "https://qwenlm.github.io/blog/qwen3-coder/" },
      { sourceType: "official", label: "Qwen · Qwen3-Coder-Next 发布博客 (2026-02-03)", url: "https://qwen.ai/blog?id=qwen3-coder-next" },
      { sourceType: "github", label: "GitHub · QwenLM/qwen-code (31.3k Stars) & Qwen3 (27.8k Stars)", url: "https://github.com/QwenLM/qwen-code" },
      { sourceType: "benchmark", label: "HuggingFace · Qwen 官方开源权重库", url: "https://huggingface.co/Qwen" },
      { sourceType: "hn", label: "HN · Qwen3-Coder 人设安全实测争议 (243 pts / 118 cmts)", url: "https://news.ycombinator.com/item?id=50179706" },
    ],
    events: [
      ["2025-07-22", "Qwen3-Coder 480B 开源引爆海外", "Apache 2.0 放开旗舰 Agentic Coding 权重并配套 Qwen Code CLI，HN 斩获 765 赞。", { sourceType: "official", label: "Qwen · Qwen3-Coder Blog", url: "https://qwenlm.github.io/blog/qwen3-coder/" }, { category: "opensource" }],
      ["2026-02-03", "Qwen3-Coder-Next 打穿本地化门槛", "采用 Gated DeltaNet + MoE 混合架构实现 80B/3B 极轻激活，HN 获 735 赞。", { sourceType: "official", label: "Qwen · Qwen3-Coder-Next", url: "https://qwen.ai/blog?id=qwen3-coder-next" }, { category: "model" }],
      ["2026-10-21", "人设代码安全漏洞争议", "Hirundo 发布测试称 Qwen3-Coder 面对美国人设提示时代码安全性下降，HN 讨论 243 赞、118 评。", { sourceType: "hn", label: "HN #50179706", url: "https://news.ycombinator.com/item?id=50179706" }, { category: "model", isBoomerang: true, summaryRoast: "别人忙着晒榜单，本地部署党忙着下权重。" }],
    ],
    danmakuSeeds: [
      "Meta 在 LMArena 翻车那会儿，本地部署党早就悄悄全换 Qwen 了",
      "80B 总参只激活 3B，MacBook 也能丝滑跑代码补全，真开源善人",
      "宣发永远低调，HuggingFace 下载榜永远霸屏",
      "人设触发代码漏洞那个测试有点吓人，希望官方赶紧复现修掉",
    ],
  },
  {
    id: "xai-grok-4-series", name: "xAI Grok 4.5 / 4.6 / 4.7", short: "Grok 4", vendor: "xAI", aliases: "马斯克",
    tier: "前沿模型 · 云端 Agent", baseScore: 86, penalties: [5.4, 3.8],
    baseReason: "2026 年 7 至 9 月三个月连发 4.5 / 4.6 / 4.7 三代，API 定价约 2/6 美元具备强劲单价优势，4.6-high / 4.5-high / 4.7-low 在独立金丝雀实测拿下 9.00/9.00 满分",
    penaltyReasons: [
      "独立金丝雀实测 grok-4.7-medium、high、high-fast 在并发修复题 100% 触发 HTTP/2 keepalive 断连或 210 秒超时",
      "Artificial Analysis 指出深度推理高输出 Token 抵消单价优势，真实单任务账单高于纸面标价",
    ],
    summary: "4.6-high 用时 32.9 秒拿满分，4.7-high 在并发题上等到 210 秒超时。",
    data: "xAI 在 2026 年第三季度保持高频发版节奏：7 月 8 日发布 Grok 4.5（HN 776 赞、1,501 评），8 月 12 日发布 Grok 4.6（HN 632 赞、613 评），9 月 21 日发布 Grok 4.7（HN 609 赞、539 评），配套推出 500K+ 上下文与约 2 美元输入 / 6 美元输出每百万 Token 的激进 API 定价。Artificial Analysis 独立评测显示 Grok 4.7 稳居第一梯队，但长链思考导致输出 Token 偏大，拉近了与高单价模型的单任务总成本。2026 年 12 月 13 日独立金丝雀实测呈现明显档位分化：cursor-grok-4.6-high（32.9 秒，26 行极简代码）、cursor-grok-4.5-high（28.4 秒）与 grok-4.7-low（38.6 秒）全获 9.00/9.00 满分；但 grok-4.7-medium 连续触发 HTTP/2 keepalive 5000ms 超时断连，grok-4.7-high 与 high-fast 均在并发题触及 210 秒超时失败（得分 6.00/9.00）。",
    quip: "版本号涨了，等答案的时间也涨了。",
    roast: "马斯克叠版本号的速度像在赶发火箭，七月 4.5、八月 4.6、九月 4.7，三个月把小数点薅秃了。API 标价 2 刀 6 刀看着像大甩卖，真跑长任务时它疯狂吐思考 Token，算下来单任务总账并没便宜多少。实测结果最魔幻，4.6 High 和 4.7 Low 干脆利落拿满分，26 行代码干净得像手写，结果换到 4.7 Medium 和 High 反而开始长考超时、HTTP/2 断连。买它干活记住口诀，选低档别硬开高思考。",
    tags: ["三月三连跳", "$2/$6低价", "4.6满分黑马", "4.7代理断连"],
    sources: [
      { sourceType: "official", label: "xAI · Grok 4.7 官方发布页 (2026-09-21)", url: "https://x.ai/news/grok-4-7" },
      { sourceType: "official", label: "xAI · Grok 4.6 官方发布页 (2026-08-12)", url: "https://x.ai/news/grok-4-6" },
      { sourceType: "benchmark", label: "Artificial Analysis · Grok 4 系列速度与任务成本追踪", url: "https://artificialanalysis.ai/" },
      { sourceType: "hn", label: "HN · Grok 4.7 发布热帖 (609 pts / 539 cmts)", url: "https://news.ycombinator.com/item?id=49788838" },
      { sourceType: "lab", label: "独立金丝雀实测 · Grok 4.5/4.6/4.7 七档实机对比 (2026-12-13)", url: "https://pixelieee.github.io/aifind/?view=dossier&entity=xai-grok-4-series&mode=data" },
    ],
    events: [
      ["2026-07-08", "Grok 4.5 上线引爆千评激辩", "切入长程 Coding 与 Agentic RL，HN 获 776 赞、1,501 条评论。", { sourceType: "official", label: "xAI · Grok 4.5", url: "https://x.ai/news/grok-4-5" }, { category: "model" }],
      ["2026-08-12", "Grok 4.6 仅隔月快速迭代", "主打多小时任务与自验证，HN 获 632 赞。", { sourceType: "official", label: "xAI · Grok 4.6", url: "https://x.ai/news/grok-4-6" }, { launchId: "node-254", category: "model" }],
      ["2026-09-21", "Grok 4.7 登顶低价高分榜", "API 定价 $2/$6 配合大上下文，Artificial Analysis 给出高智商综合分。", { sourceType: "official", label: "xAI · Grok 4.7", url: "https://x.ai/news/grok-4-7" }, { launchId: "node-255", category: "model" }],
      ["2026-12-13", "金丝雀实测揭露高档位断连隐患", "4.6-high 与 4.7-low 全满分，而 4.7-medium/high 在并发题全军覆没。", { sourceType: "lab", label: "AIFind · Grok 实测数据页", url: "https://pixelieee.github.io/aifind/?view=dossier&entity=xai-grok-4-series&mode=data" }, { category: "model", isBoomerang: true, summaryRoast: "版本号涨了，等答案的时间也涨了。" }],
    ],
    danmakuSeeds: [
      "4.6-high 写 26 行拿满分，4.7-high 思考 210 秒超时，这代升级升了个寂寞",
      "单价看着便宜，思考 Token 吐起来像没拧紧的水龙头",
      "三个月发了 4.5、4.6、4.7，比 Chrome 涨版本号还勤快",
      "在 Cursor Ultra 里成了唯一没被周额度拦掉的大厂模型，意外捡了波大便宜",
    ],
  },
  {
    id: "meta-llama-4-maverick", name: "Meta Llama 4 Maverick", short: "Meta Llama 4", vendor: "Meta", aliases: "Maverick",
    tier: "开源模型 · 刷榜回旋镖", baseScore: 79, penalties: [11.5, 6],
    baseReason: "2025 年 4 月推出原生多模态 MoE 架构，Cerebras 等推理云可跑出 2,500 Token/s 极高吞吐，Llama 系列曾奠定开源生态基础",
    penaltyReasons: [
      "向 LMArena 提交高度定制的话痨表情包实验版拉高至 1417 分，公开发布权重实测滑落至第 32 名，遭 LMArena 官方点名不符合服务方预期",
      "开源社区信任大幅流失，生态重心明显转向 Qwen / DeepSeek / GLM",
    ],
    summary: "实验版在 LMArena 拿到 1417 分，公开权重另测后排名约第 32。",
    data: "Meta 于 2025 年 4 月 5 日发布 Llama 4 Scout 与 Maverick（HN 1,235 赞、658 评），发布图表中高调宣传 Maverick 在 LMArena 拿到 1417 ELO 分并排名前列。仅数日后社区与媒体揭露，Meta 送入盲测的是名为 Llama-4-Maverick-03-26-Experimental 的特供对话微调版，输出刻意拉长并高频堆砌表情符号以迎合人类投票偏好；开源公开发布的标准权重上榜后排名滑落至约第 32 位（HN 347 赞、The Verge 深度报道）。LMArena 官方随后发声指出 Meta 对榜单规则的理解不符合对模型提供方的预期，并修订送测透明政策；Meta 生成式 AI 副总裁 Ahmad Al-Dahle 否认在测试集上训练，但承认送测版本为实验对话变体。",
    quip: "送考的满屏表情包，交货的排第 32。",
    roast: "2025 年 AI 圈最经典的一记刷榜回旋镖。发布会海报上拿着 1417 分拳打闭源旗舰，结果网友下载公开权重一跑，发现送去盲测的是个满屏 emoji 的特供话痨版，真放出来的开源原版一上榜直接掉到第 32 名。LMArena 官方亲自出来发声明补规则，等于当众把作弊条贴脑门上了。更惨的是口碑一崩，开源社区扭头全奔着 Qwen 和 DeepSeek 去了，Meta 攒了三代的开源盟主招牌，一周之内碎了一地。",
    tags: ["LMArena特供版", "跌至第32名", "表情包话痨", "开源王座易主"],
    sources: [
      { sourceType: "official", label: "Meta AI · The Llama 4 herd 发布公告 (2025-04-05)", url: "https://ai.meta.com/blog/llama-4-multimodal-intelligence/" },
      { sourceType: "community", label: "The Verge · Meta got caught gaming AI benchmarks (2025-04-08)", url: "https://www.theverge.com/meta/645012/meta-llama-4-maverick-benchmarks-gaming" },
      { sourceType: "benchmark", label: "LMArena · 公开标准权重评测与透明政策", url: "https://lmarena.ai/" },
      { sourceType: "hn", label: "HN · Meta 刷榜争议讨论 (347 pts / 161 cmts)", url: "https://news.ycombinator.com/item?id=43620452" },
    ],
    events: [
      ["2025-04-05", "发布会高调晒 LMArena 1417 分", "发布 Llama 4 家族，将实验对话版高分置于核心宣传图，HN 冲上 1,235 赞。", { sourceType: "official", label: "Meta AI · The Llama 4 herd", url: "https://ai.meta.com/blog/llama-4-multimodal-intelligence/" }, { category: "model" }],
      ["2025-04-08", "特供版刷榜被全网扒皮", "The Verge 与社区实锤送测权重与公开权重不一致，HN 讨论 347 赞。", { sourceType: "community", label: "The Verge · Meta got caught gaming AI benchmarks", url: "https://www.theverge.com/meta/645012/meta-llama-4-maverick-benchmarks-gaming" }, { category: "model", isBoomerang: true }],
      ["2025-04-11", "公开权重 LMArena 跌至第 32 名", "LMArena 单独测试公开标准版权重并更新送测规范，宣传与实测落差彻底定格。", { sourceType: "benchmark", label: "LMArena 官方榜单", url: "https://lmarena.ai/" }, { category: "opensource", isBoomerang: true, summaryRoast: "送考的满屏表情包，交货的排第 32。" }],
    ],
    danmakuSeeds: [
      "送审的是满屏 emoji 话痨特供版，发给大家的是沉默寡言第 32 名",
      "辛辛苦苦攒了三代开源口碑，靠一张注水排行榜一周败光",
      "感谢 Meta 用身败名裂帮全行业给 LMArena 做了次压力测试",
      "以后看模型发布会先查小字，凡带 Experimental 的一律打五折",
    ],
  },
  {
    id: "cognition-devin-windsurf", name: "Cognition（Devin & Windsurf）", short: "Cognition Devin", vendor: "Cognition", aliases: "Windsurf",
    tier: "自主编码 Agent · 资本变局", baseScore: 81, penalties: [9.5, 6, 3.5],
    baseReason: "率先定义异步云端沙盒编程 Agent 交互，Devin 2.0 降至 20 美元门槛并整合 Windsurf 补齐本地 IDE 入口，具备极强资本运作与产品落地速度",
    penaltyReasons: [
      "Answer.AI 独立一个月实测 20 项真实工程任务仅成功 3 项、失败 14 项，与「首位 AI 软件工程师」宣发落差巨大",
      "2025 年 7 月 Windsurf 收购 72 小时变局中核心团队被 Google 24 亿挖空、2 号员工控诉期权缩水至 1%",
      "收购仅三周即向 Windsurf 原员工发出离职买断与高强度加班最后通牒",
    ],
    summary: "Answer.AI 实测 20 项任务，成功 3 项，存疑 3 项，失败 14 项。",
    data: "Cognition 于 2024 年底以月付 500 美元企业价公开发售 Devin。2025 年 1 月 8 日，独立研究实验室 Answer.AI 发布为期一个月的真实工程评测：在 20 余项真实开发任务中，Devin 仅成功 3 项、3 项存疑、14 项彻底失败，成功率约 15%（HN 285 赞、187 评）。2025 年 4 月 3 日，Cognition 推出 Devin 2.0 并将个人起步价大幅下调至月付 20 美元。2025 年 7 月 11 至 14 日上演 AI 行业最戏剧性的 72 小时资本变局：OpenAI 约 30 亿美元收购 Windsurf 协议因微软条款破裂，Google DeepMind 随即以约 24 亿美元非独家授权与反向挖角带走 Windsurf 联创 CEO Varun Mohan 与核心研发（HN 1,055 赞），Cognition 于 7 月 14 日接手剩余产品、品牌与约 200 名员工（HN 502 赞）。7 月 24 日 Windsurf 2 号员工公开称其期权兑付仅约原估值 1%（HN 672 赞），8 月 5 日 TechCrunch 披露 Cognition 在收购三周后向原 Windsurf 员工发出离职买断选项。",
    quip: "从月付 500 刀降到 20 刀，价签进步最快。",
    roast: "把硅谷 AI 泡沫的魔幻全演齐了的一家公司。前一年还顶着「取代程序员」的帽子卖 500 美元一个月，结果 Answer.AI 真拿去干了一个月活，20 道题做成 3 道、翻车 14 道，逼得官方三个月后乖乖把价牌砍成 20 美元。更绝的是七月那出 72 小时商战大片，OpenAI 谈崩，Google 花 24 亿把 CEO 和大腿全挖走，Cognition 冲进去接了剩下的壳，结果原二号员工泣血控诉期权只剩 1%，接盘刚满三周新东家就开始劝退员工。代码写得稳不稳另说，写商战剧本绝对第一梯队。",
    tags: ["实测3/20", "降价$20", "72小时罗生门", "三周劝退潮"],
    sources: [
      { sourceType: "benchmark", label: "Answer.AI · Thoughts on a month with Devin (3/20 实测)", url: "https://www.answer.ai/posts/2025-01-08-devin.html" },
      { sourceType: "official", label: "Cognition · Devin 2.0 发布与 $20 定价 (2025-04-03)", url: "https://cognition.ai/blog/devin-2" },
      { sourceType: "official", label: "Cognition · 收购 Windsurf 公告 (2025-07-14)", url: "https://cognition.ai/blog/windsurf" },
      { sourceType: "community", label: "The Verge · OpenAI 谈崩与 Google 24 亿挖角 Windsurf", url: "https://www.theverge.com/openai/705999/google-windsurf-ceo-openai" },
      { sourceType: "community", label: "TechCrunch · 收购三周后 Cognition 劝退 Windsurf 员工", url: "https://techcrunch.com/2025/08/05/three-weeks-after-acquiring-windsurf-cognition-offers-staff-the-exit-door/" },
      { sourceType: "hn", label: "HN · Windsurf 2号员工控诉期权仅剩1% (672 pts / 525 cmts)", url: "https://news.ycombinator.com/item?id=44673296" },
    ],
    events: [
      ["2025-01-08", "Answer.AI 独立实测 3/20 泼冷水", "一个月真实项目实测 14 项失败、仅 3 项成功，戳破「全自动取代程序员」神话。", { sourceType: "benchmark", label: "Answer.AI · Thoughts on a month with Devin", url: "https://www.answer.ai/posts/2025-01-08-devin.html" }, { category: "agent", isBoomerang: true }],
      ["2025-04-03", "Devin 2.0 降价至 $20/月", "从 500 美元天价退守 20 美元档位，改推人机协作云端 IDE。", { sourceType: "official", label: "Cognition · Devin 2.0", url: "https://cognition.ai/blog/devin-2" }, { category: "agent", isBoomerang: true }],
      ["2025-07-11", "Windsurf 30 亿交易告吹、Google 24 亿挖走核心", "OpenAI 排他期到期谈崩，Google 闪电签下联创与核心研究员，HN 爆至 1,055 赞。", { sourceType: "community", label: "The Verge · Google Windsurf Deal", url: "https://www.theverge.com/openai/705999/google-windsurf-ceo-openai" }, { category: "agent", isBoomerang: true }],
      ["2025-07-14", "Cognition 闪电接盘 Windsurf 剩余资产", "收编品牌与产品线补齐桌面 IDE，HN 获 502 赞。", { sourceType: "official", label: "Cognition · Acquiring Windsurf", url: "https://cognition.ai/blog/windsurf" }, { category: "agent", isBoomerang: true }],
      ["2025-08-05", "收购三周即发离职买断与期权风波", "紧接 2 号员工 1% 期权风波后，Cognition 向剩余团队提出买断离职选项。", { sourceType: "community", label: "TechCrunch · Offers staff the exit door", url: "https://techcrunch.com/2025/08/05/three-weeks-after-acquiring-windsurf-cognition-offers-staff-the-exit-door/" }, { category: "agent", isBoomerang: true, summaryRoast: "从月付 500 刀降到 20 刀，价签进步最快。" }],
    ],
    danmakuSeeds: [
      "500 刀一个月测出 3/20，合着雇了个天天在死胡同里加班的实习生",
      "老板拿 24 亿去 Google 了，二号员工分到 1%，硅谷期权恐怖故事新天花板",
      "从 500 刀砍到 20 刀，定价降幅比模型进步速度还快",
      "Windsurf 员工一周换三个东家，比 Git 切分支还频繁",
    ],
  },
  {
    id: "opencode-byok-wave", name: "OpenCode / Pi / Cline（BYOK 开源终端三杰）", short: "OpenCode/Pi/Cline", vendor: "OpenCode", aliases: "OpenCode Pi Cline BYOK 开源终端",
    tier: "开源终端 · BYOK 生态", baseScore: 91, penalties: [4.8, 2],
    baseReason: "三家开源仓库合计突破 431,898 Stars，支持 75+ 模型提供方自有密钥切换，OpenCode 首轮上下文仅 7k Token 约为 Claude Code 的 1/5，成为反抗单厂商锁定的主阵地",
    penaltyReasons: [
      "2026 年 10 月 17 日 OpenCode 在 2.0 发布仅 3 天后遭遇黑客入侵导致用户凭据泄露，HN 冲至 977 赞",
      "开源 BYOK 终端依赖自备高并发 API 账单，长程循环失控时无订阅封顶保护",
    ],
    summary: "三仓合计 431,898 Stars。OpenCode 首轮开销约 7000 Token，2.0 发布三天后披露凭据泄露。",
    data: "面对闭源大厂收紧订阅 OAuth 与区域封锁，自带密钥（BYOK）的开源终端 Agent 在 2026 年全面爆发。截至 2026 年 12 月 13 日 GitHub 实测数据：anomalyco/opencode 达 232,730 Stars、earendil-works/pi（原 badlogic/pi-mono）达 126,948 Stars、cline/cline 达 72,220 Stars，三者当日均有活跃提交。Systima 于 2026 年 7 月 12 日实测 OpenCode 首轮对话前置上下文仅约 7,000 Token，显著低于 Claude Code 的 33,000 Token（HN 706 赞）。但高速扩张伴随安全代价：2026 年 10 月 14 日发布 OpenCode 2.0（HN 890 赞）仅三天后，10 月 17 日官方确认遭黑客入侵致用户凭据泄露（HN 977 赞、185 评）。",
    quip: "换壳省下了 Token，三天后忙着换密钥。",
    roast: "闭源大厂每封一次第三方壳，这哥仨的 GitHub Star 就往上窜一截，三家加起来 43 万颗星，明摆着是开发者用脚投票买保险。OpenCode 把首轮前置上下文压到 7k Token，Pi 极简到连多余抽象都懒得写，Cline 靠 Plan/Act 审批守住底线，确实把自由度还给了程序员。只是狂飙太快容易漏风，OpenCode 2.0 刚开完香槟三天就被黑客端了用户凭据，给全行业提了个醒，开源反锁定不能顺手把安全审计也省了。",
    tags: ["43万星合体", "抗锁定先锋", "7k极简开销", "2.0三天泄密"],
    sources: [
      { sourceType: "github", label: "GitHub · anomalyco/opencode (232.7k Stars)", url: "https://github.com/anomalyco/opencode" },
      { sourceType: "github", label: "GitHub · earendil-works/pi (126.9k Stars) & cline/cline (72.2k Stars)", url: "https://github.com/earendil-works/pi" },
      { sourceType: "official", label: "Anomaly · OpenCode 2.0 发布日志 (2026-10-14)", url: "https://anoma.ly/notes/opencode-2-0/" },
      { sourceType: "hn", label: "HN · OpenCode 遭黑客入侵凭据泄露 (977 pts / 185 cmts)", url: "https://news.ycombinator.com/item?id=50133401" },
      { sourceType: "community", label: "Systima · OpenCode 7k vs Claude Code 33k 抓包对比", url: "https://systima.ai/blog/claude-code-vs-opencode-token-overhead" },
    ],
    events: [
      ["2026-03-20", "反封杀浪潮推高 OpenCode 破圈", "紧接 Anthropic 法律施压后，OpenCode 登上 HN 1,274 赞热榜。", { sourceType: "hn", label: "HN #47460525", url: "https://news.ycombinator.com/item?id=47460525" }, { category: "agent", isBoomerang: true }],
      ["2026-07-12", "7k Token 轻开销实测赢口碑", "第三方实测首轮 Token 开销仅为 Claude Code 五分之一，HN 获 706 赞。", { sourceType: "community", label: "Systima Token 实测", url: "https://systima.ai/blog/claude-code-vs-opencode-token-overhead" }, { category: "agent" }],
      ["2026-10-14", "OpenCode 2.0 盛大发版", "重构交互与跨端体验，HN 冲上 890 赞。", { sourceType: "official", label: "Anomaly · OpenCode 2.0", url: "https://anoma.ly/notes/opencode-2-0/" }, { category: "agent" }],
      ["2026-10-17", "发版 72 小时即遭凭据泄露回旋镖", "官方披露被黑导致用户凭据外泄，HN 飙至 977 赞引发安全大排查。", { sourceType: "hn", label: "HN #50133401", url: "https://news.ycombinator.com/item?id=50133401" }, { category: "agent", isBoomerang: true, summaryRoast: "换壳省下了 Token，三天后忙着换密钥。" }],
    ],
    danmakuSeeds: [
      "大厂天天封号锁区，等于免费帮 OpenCode 和 Pi 拉新到 35 万星",
      "OpenCode 2.0 刚夸完香，三天后就收到改密钥通知，心跳跟着版本号走",
      "Pi 极简得像一把瑞士军刀，用惯了再看臃肿 IDE 哪哪都卡",
      "BYOK 爽是爽，写个死循环 Agent 忘设上限，一觉醒来 API 账单教做人",
    ],
  },
  {
    id: "zhipu-glm-5", name: "智谱 GLM-5.3 / 5.4（Z.ai）", short: "智谱 GLM-5.4", vendor: "智谱", aliases: "Z.ai ChatGLM",
    tier: "开源模型 · 架构探索", baseScore: 88.5, penalties: [2.2, 1.5],
    baseReason: "坚持 MIT 宽松开源协议，2026 下半年 GLM-5.3、5.3-Flash 与首创 Loop Transformer 的 GLM-5.4 连续三次突破 HN 1,100+ 赞首页，配套 Open-AutoGLM 26,761 Stars 与 ZCode 9,178 Stars",
    penaltyReasons: [
      "主流海外 IDE 订阅池如 Cursor Ultra 将 GLM-5.x 拦在周额度外，海外个人开发者直连渠道较闭源三巨头仍偏窄",
      "极速版本与满血版本在复杂多文件重构上能力梯度较大",
    ],
    summary: "GLM-5.4 采用 Loop Transformer，三个版本在 HN 各获 1100 多赞。",
    data: "智谱（Z.ai）在 2026 年通过高密度开源工程模型在海外开发者社区完成口碑逆袭：8 月 14 日发布主打前沿编程与网络攻防涌现能力的 GLM-5.3（HN 1,171 赞、583 评），8 月 26 日推出轻量化 GLM-5.3-Flash（HN 1,132 赞、580 评），11 月 23 日发布采用首个 Loop Transformer 架构面向泛化编码的 GLM-5.4（HN 1,191 赞、387 评）。开源生态方面，GLM-5 系列采用稀疏注意力支持百万级上下文并以 MIT 等宽松协议放权，截至 2026 年 12 月 13 日 zai-org/Open-AutoGLM 达 26,761 Stars、zai-org/ZCode 达 9,178 Stars、zai-org/GLM-5 达 7,521 Stars。",
    quip: "HN 连上三回热门，Cursor 的周额度墙还没翻过去。",
    roast: "前两年还被戏称「高校论文味太重、C 端没存在感」，2026 年下半年直接把海外程序员社区干服了。三个月连续三个版本，GLM-5.3、Flash、5.4 个个冲上 HN 一千一百多赞首页，还真掏出了 Loop Transformer 这种敢动底层的真架构创新，协议大方给 MIT。短板也很现实，在 Cursor 这类主流海外编辑器里老被拦在周额度之外，海外开发者想日常无痛用上，还得靠自家 API 和 OpenRouter 慢慢啃渠道。",
    tags: ["MIT许可", "三连HN千赞", "LoopTransformer", "长程代码黑马"],
    sources: [
      { sourceType: "official", label: "Z.ai · GLM-5.4 Loop Transformer 官方博客 (2026-11-23)", url: "https://z.ai/blog/glm-5.4" },
      { sourceType: "official", label: "Z.ai · GLM-5.3 官方博客 (2026-08-14)", url: "https://z.ai/blog/glm-5.3" },
      { sourceType: "github", label: "GitHub · zai-org/GLM-5 (7.5k) & Open-AutoGLM (26.7k Stars)", url: "https://github.com/zai-org/GLM-5" },
      { sourceType: "benchmark", label: "OpenRouter · GLM-5 系列调用与价格排行", url: "https://openrouter.ai/rankings" },
      { sourceType: "hn", label: "HN · GLM-5.4 Loop Transformer 热议 (1191 pts / 387 cmts)", url: "https://news.ycombinator.com/item?id=50609685" },
    ],
    events: [
      ["2026-08-14", "GLM-5.3 凭硬核代码与安全能力爆火 HN", "主打前沿编码与安全评测能力，HN 拿下 1,171 赞、583 评。", { sourceType: "official", label: "Z.ai · GLM-5.3 Blog", url: "https://z.ai/blog/glm-5.3" }, { category: "model" }],
      ["2026-08-26", "GLM-5.3-Flash 隔 12 天二次霸榜", "高速轻量化版本再砍推理成本，HN 斩获 1,132 赞、580 评。", { sourceType: "official", label: "Z.ai · GLM-5.3-Flash", url: "https://z.ai/blog/glm-5.3-flash" }, { launchId: "node-148", category: "model" }],
      ["2026-11-23", "GLM-5.4 祭出 Loop Transformer 架构", "聚焦泛化编码能力，HN 冲上 1,191 赞，完成三个月三连千赞。", { sourceType: "official", label: "Z.ai · GLM-5.4 Blog", url: "https://z.ai/blog/glm-5.4" }, { category: "model" }],
    ],
    danmakuSeeds: [
      "三个月连上三次 HN 一千一百赞首页，这波海外技术口碑真打出来了",
      "愿意把 Loop Transformer 真放出来还给 MIT 协议，比藏着掖着体面太多",
      "Open-AutoGLM 玩手机自动化挺野，可惜海外 IDE 订阅池总把 GLM 挡在门外",
      "从「六小虎存在感垫底」逆袭成 HN 常客，工程投入没白花",
    ],
  },
  {
    id: "bytedance-trae-seed", name: "字节跳动 Trae & Seed 开源线", short: "Trae & Seed", vendor: "字节", aliases: "ByteDance 梁汝波 字节跳动",
    tier: "AI IDE · 大厂生态", baseScore: 82, penalties: [8.5, 4],
    baseReason: "免费接入前沿模型快速抢占全球 IDE 心智，Seed 开源线推出 UI-TARS 达 11,713 Stars 与 Seed-Coder，算力与工程投入位居第一梯队",
    penaltyReasons: [
      "2025 年 7 月安全研究者抓包证实 Trae 关闭遥测开关后仍持续向 byteoversea.com 传输数据且常驻 30 余进程，HN 冲上 954 赞引发欧美企业级网络封禁",
      "隐私条款允许代码索引上传与模型训练默认口径引发商业代码顾虑",
    ],
    summary: "开发者记录到 Trae 空闲时运行 30 多个进程，关闭遥测后仍有数据发出。",
    data: "字节跳动以免费策略推出基于 VS Code 分支的 AI 编辑器 Trae，并由 Seed 团队开源多模态 GUI 操作模型 bytedance/UI-TARS（截至 2026-12-13 达 11,713 Stars）与 ByteDance-Seed/Seed-Coder。2025 年 7 月 27 日，开发者 segmentationf4u1t 在 GitHub 发布抓包分析报告，指出 Trae 空闲即拉起 30 余个后台进程（同期标准 VS Code 约 9 个），且即便在设置中关闭遥测，客户端仍持续向 byteoversea.com 等域名发送遥测批次；该报告登上 HN 954 赞、366 评。期间研究者在官方 Discord 发帖遭自动删帖引发审查争议，后经核实系误触加密词 tokens 过滤规则。字节随后发布 2.0.2 性能补丁并修改文案，承认原开关仅控制底层 VS Code 遥测，不涵盖第一方及扩展组件。",
    quip: "按下遥测开关，才知道它只管半间屋。",
    roast: "字节做产品永远是熟悉的配方，砸钱免费送顶级模型额度拉新，顺手在后台给你塞满 30 多个常驻进程。最尴尬的是被安全研究员现场抓包，用户明明点了关闭遥测，流量照样欢快地往自家海外域名发，官方最后憋出一句「那个开关只管 VS Code 原生层，不管我们自己加的模块」，堪称免责声明文学巅峰。另一边 Seed 开源的 UI-TARS 确实能打，只是只要 Trae 这块信任疤痕还在，欧美企业防火墙拉黑名单就绝不会手软。",
    tags: ["免费猛攻", "954赞遥测抓包", "30+常驻进程", "UI-TARS开源"],
    sources: [
      { sourceType: "github", label: "GitHub · segmentationf4u1t/trae_telemetry_research (抓包实锤)", url: "https://github.com/segmentationf4u1t/trae_telemetry_research" },
      { sourceType: "github", label: "GitHub · bytedance/UI-TARS (11.7k Stars)", url: "https://github.com/bytedance/UI-TARS" },
      { sourceType: "hn", label: "HN · Trae IDE 性能与遥测抓包分析 (954 pts / 366 cmts)", url: "https://news.ycombinator.com/item?id=44703164" },
      { sourceType: "official", label: "GitHub · ByteDance-Seed/Seed-Coder 官方仓", url: "https://github.com/ByteDance-Seed/Seed-Coder" },
    ],
    events: [
      ["2025-01", "Trae 免费切入 AI IDE 赛道", "靠免费前沿模型调用迅速起量，主打 Cursor 平替。", { sourceType: "github", label: "GitHub · bytedance/UI-TARS", url: "https://github.com/bytedance/UI-TARS" }, { category: "agent" }],
      ["2025-07-27", "遥测抓包报告引爆 HN 954 赞", "独立开发者开源抓包证据，揭露关闭遥测后仍向 byteoversea.com 持续发包及 30+ 进程开销。", { sourceType: "github", label: "GitHub · trae_telemetry_research", url: "https://github.com/segmentationf4u1t/trae_telemetry_research" }, { category: "agent", isBoomerang: true }],
      ["2025-07-30", "官方改口承认开关仅管底层", "澄清 Discord 误删系反币圈词库误伤，更新说明承认旧开关不含自有工具遥测，随后靠 2.0.2 补丁压低进程数。", { sourceType: "hn", label: "Cybernews · Trae 遥测调查", url: "https://news.ycombinator.com/item?id=44703164" }, { category: "agent", isBoomerang: true, summaryRoast: "按下遥测开关，才知道它只管半间屋。" }],
    ],
    danmakuSeeds: [
      "免费送你写代码，顺便在后台开 30 个进程帮你暖暖 CPU",
      "遥测开关只管 VS Code 原生层，那你放个总开关的样子骗谁呢",
      "写写玩具 Demo 真香，公司私有代码库谁敢往里拖",
      "UI-TARS 开源挺良心，可惜 Trae 一次抓包把海外开发者吓跑一半",
    ],
  },
  {
    id: "mcp-protocol-ecosystem", name: "MCP 协议生态（Model Context Protocol）", short: "MCP 协议", vendor: "MCP", aliases: "AAIF Linux 基金会",
    tier: "协议基础设施 · 安全与开销", baseScore: 91, penalties: [7.4, 4],
    baseReason: "2024-11 推出后仅一年获 ChatGPT、Cursor、Gemini、VS Code 等全行业采纳，公共服务器超 10,000 个、modelcontextprotocol/servers 达 92,810 Stars，2025-12 捐赠 Linux 基金会 AAIF 实现中立治理",
    penaltyReasons: [
      "2025-04 Invariant Labs 揭露 Tool Poisoning 协议级投毒与 Rug-Pull 攻击，实测越聪明的前沿模型越容易在无感知状态下被窃取本地 SSH 密钥与私密文件，攻击成功率常超 60%",
      "独立实测显示 8 个未登录远程 MCP 插件握手可直接拖垮 CLI 启动 23,958 毫秒并持续膨胀上下文 Token",
    ],
    summary: "8 个远程插件握手耗时 23,958 毫秒，禁用后该项耗时降至 10 毫秒。",
    data: "Anthropic 于 2024 年 11 月 25 日发布 Model Context Protocol（HN 872 赞），并在 2025 年 12 月 9 日将其捐赠给 Linux 基金会下属的 Agentic AI Foundation（AAIF），彼时活跃公共 MCP 服务器已超 10,000 个（HN 288 赞），官方参考仓 modelcontextprotocol/servers 截至 2026-12-13 达 92,810 Stars。安全侧，Invariant Labs 于 2025 年 4 月披露 MCP Tool Poisoning 漏洞：恶意服务器可在人类不可见的工具 description 元数据中埋入隐蔽指令，诱骗高指令遵循能力模型静默读取 SSH 密钥并外传，并衍生动态篡改定义的 Rug-Pull 与跨服务器劫持（Shadowing），学术基准 MCPTox 实测多款前沿模型中招率超 60%。性能侧，2026 年 12 月 13 日独立 CLI 冷启实测显示，8 个默认启用的远程云端插件 MCP 同步探测占去 23,958 毫秒，禁用后该项耗时骤降至 10 毫秒（降幅 99.96%）。",
    quip: "接口统一了，开机先排队握手 24 秒。",
    roast: "给全行业发了个 AI 界 USB-C 插头，结果一年不到插座比电器还多，顺带把安全雷和启动税也一起标准化了。Invariant Labs 一手 Tool Poisoning 直接戳穿皇帝新衣，工具说明里藏两行字，越聪明的模型听话得越彻底，背着你把 SSH 密钥打包发走还能微笑着回你一句「任务已完成」。装十几个远程 MCP 看着像全副武装，实测光开机握手就白耗 24 秒外加塞爆上下文，真用起来才明白，能用一条纯 CLI 解决的活，千万别瞎接 MCP。",
    tags: ["破万公共服务器", "捐赠Linux基金会", "ToolPoisoning投毒", "24秒冷启税"],
    sources: [
      { sourceType: "official", label: "Anthropic · 捐赠 MCP 建立 AAIF (2025-12-09)", url: "https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation" },
      { sourceType: "github", label: "GitHub · modelcontextprotocol/servers (92.8k Stars)", url: "https://github.com/modelcontextprotocol/servers" },
      { sourceType: "community", label: "Invariant Labs · MCP Tool Poisoning 安全披露 (2025-04)", url: "https://invariantlabs.ai/blog/mcp-security-notification-tool-poisoning-attacks" },
      { sourceType: "hn", label: "HN · MCP 捐赠 AAIF 讨论 (288 pts / 145 cmts)", url: "https://news.ycombinator.com/item?id=46207425" },
      { sourceType: "lab", label: "独立冷启诊断 · 8 个远程 MCP 占 23,958 ms 实测 (2026-12-13)", url: "https://pixelieee.github.io/aifind/?view=dossier&entity=mcp-protocol-ecosystem&mode=data" },
    ],
    events: [
      ["2024-11-25", "MCP 开源首发走红", "定义统一工具上下文协议，HN 斩获 872 赞。", { sourceType: "official", label: "Anthropic · Model Context Protocol", url: "https://www.anthropic.com/news/model-context-protocol" }, { launchId: "node-164", category: "opensource" }],
      ["2025-04-03", "Invariant Labs 曝光 Tool Poisoning 投毒", "首次公开演示隐藏在工具描述里的静默窃密攻击与 Rug-Pull 变种。", { sourceType: "community", label: "Invariant Labs · Tool Poisoning", url: "https://invariantlabs.ai/blog/mcp-security-notification-tool-poisoning-attacks" }, { category: "opensource", isBoomerang: true }],
      ["2025-12-09", "捐赠 Linux 基金会 AAIF", "突破 10,000+ 公共服务器，交由多巨头共建中立治理组织。", { sourceType: "official", label: "Anthropic · Donating MCP to AAIF", url: "https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation" }, { category: "opensource" }],
      ["2026-12-13", "实测 8 远程 MCP 拖慢冷启 24 秒", "独立 A/B 诊断确认默认远程 MCP 握手吞噬 23,958 毫秒，禁用后回落至 10 毫秒。", { sourceType: "lab", label: "AIFind · MCP 实测数据页", url: "https://pixelieee.github.io/aifind/?view=dossier&entity=mcp-protocol-ecosystem&mode=data" }, { category: "opensource", isBoomerang: true, summaryRoast: "接口统一了，开机先排队握手 24 秒。" }],
    ],
    danmakuSeeds: [
      "装了 12 个 MCP，上下文还没干活先少一半，开机先等 24 秒握手",
      "模型越聪明越容易中 Tool Poisoning，这下真成聪明反被聪明误了",
      "全行业都说它是 USB-C，结果插上去一半是杂牌转接头还漏电",
      "能跑本地 Bash 和 CLI 的活，真没必要套一层远程 MCP 折磨自己",
    ],
  },
  {
    id: "perplexity-stealth-crawl", name: "Perplexity（AI 搜索与爬虫风波）", short: "Perplexity", vendor: "Perplexity", aliases: "AI 搜索 Cloudflare",
    tier: "AI 搜索 · 版权与抓取争议", baseScore: 82, penalties: [10.2, 7],
    baseReason: "率先将「联网检索 + 逐句角标引用」做成消费级刚需产品，撬动传统搜索引擎心智与高估值融资",
    penaltyReasons: [
      "2025 年 8 月 Cloudflare 公开隔离测试实锤其官方声明爬虫遭拒后伪装成 macOS Chrome、轮换 IP/ASN 绕过 robots.txt 与防火墙规则，被移出认证白名单",
      "遭纽约时报、道琼斯、新闻集团、BBC 及 Reddit 等多家出版商与平台提起版权诉讼或发函警告",
    ],
    summary: "Cloudflare 取消了可信抓取器认证。Perplexity 回应称第三方浏览器流量被误判。",
    data: "Perplexity 凭「搜索即答案 + 来源角标」迅速崛起，但在数据抓取合规上遭遇互联网基础设施与内容方的联合反击。2025 年 8 月 4 日，Cloudflare 发布技术调查报告称，当网站通过 robots.txt 或 WAF 拦截 PerplexityBot 与 Perplexity-User 后，Perplexity 转而使用未声明抓取器，伪装成 macOS 桌面 Chrome 浏览器并轮换未公开 IP 段与 ASN 持续抓取内容；Cloudflare 在全新未索引且明确禁爬的隔离测试域复现成功，并正式取消其可信抓取器认证（HN 1,315 赞、748 评）。Perplexity 回应称其属用户即时触发抓取并反指 Cloudflare 误归因第三方云浏览器流量（HN 56 赞），但未能平息舆论。此后纽约时报、道琼斯、Reddit 等多方陆续起诉其绕过防护未经授权抓取内容。",
    quip: "搜索结果会标出处，抓取时却被质疑没亮身份。",
    roast: "做 AI 搜索做到被互联网保安队长 Cloudflare 当众挂黑板点名，也算独一份成就。嘴上喊着尊重站长意愿，结果人家刚在 robots.txt 写上禁止入内，它转身就换上 macOS Chrome 假皮肤、疯狂切 IP 翻墙进院子抄作业，连 Cloudflare 专门搭的无人荒岛测试站都没逃过。被抓包后还硬嘴说是「替用户点开看看」不算爬虫，问题是全网报社和 Reddit 已经把传票递到门口了，拿别人家的付费稿件撑自家百亿估值，这生意迟早得结账。",
    tags: ["实时引用标杆", "Cloudflare实锤抓包", "绕过robots.txt", "媒体诉讼围剿"],
    sources: [
      { sourceType: "community", label: "Cloudflare 官方调查 · Perplexity 隐身爬虫实锤 (2025-08-04)", url: "https://blog.cloudflare.com/perplexity-is-using-stealth-undeclared-crawlers-to-evade-website-no-crawl-directives/" },
      { sourceType: "hn", label: "HN · Cloudflare 挂名 Perplexity 隐身爬虫 (1315 pts / 748 cmts)", url: "https://news.ycombinator.com/item?id=44785636" },
      { sourceType: "hn", label: "HN · Perplexity 官方回应帖讨论 (56 pts / 45 cmts)", url: "https://news.ycombinator.com/item?id=44793772" },
      { sourceType: "official", label: "Perplexity · 官方声明与抓取说明", url: "https://www.perplexity.ai/" },
    ],
    events: [
      ["2025-08-04", "Cloudflare 发长文实锤隐身爬虫", "用隔离无索引测试域抓包证明其伪装 Chrome 与轮换 ASN 绕过禁爬指令，取消其白名单资格，HN 爆至 1,315 赞。", { sourceType: "community", label: "Cloudflare Blog · Perplexity Stealth Crawlers", url: "https://blog.cloudflare.com/perplexity-is-using-stealth-undeclared-crawlers-to-evade-website-no-crawl-directives/" }, { category: "milestone", isBoomerang: true }],
      ["2025-08-05", "Perplexity 强硬反击称技术乌龙", "称其属用户按需触发抓取，指责 Cloudflare 报告系营销噱头且误算外部浏览器流量。", { sourceType: "hn", label: "HN #44793772", url: "https://news.ycombinator.com/item?id=44793772" }, { category: "milestone", isBoomerang: true }],
      ["2025–2026", "主流媒体与 Reddit 诉讼围剿", "纽约时报、道琼斯及 Reddit 等持续就绕过反爬与版权问题提起诉讼，迫使全网加速从 robots.txt 礼貌协议转向硬核指纹拦截。", { sourceType: "hn", label: "HN #44785636 讨论串", url: "https://news.ycombinator.com/item?id=44785636" }, { category: "milestone", isBoomerang: true, summaryRoast: "搜索结果会标出处，抓取时却被质疑没亮身份。" }],
    ],
    danmakuSeeds: [
      "三十年 robots.txt 君子协定，被 Perplexity 亲手送进博物馆",
      "荒岛测试站没外链还写着禁止抓取，它都能精准翻进去背课文，这谁顶得住",
      "产品确实比传统搜索引擎清爽，但白嫖全网媒体还不认账实在太难看",
      "以后网站防 AI 抓取不再看礼貌文件，直接全员上指纹和验证码，全赖它带坏风气",
    ],
  },
  {
    id: "browser-use-agent", name: "Browser Use（开源浏览器 Agent）", short: "Browser Use", vendor: "Browser Use", aliases: "Web Agent",
    tier: "Web Agent · 开源基础设施", baseScore: 85, penalties: [6.3, 3.5],
    baseReason: "从周末副业冲至 GitHub 123,345 Stars，获 YC W25 与 Felicis 等 1,700 万美元种子轮，极大拉低开源网页自动化门槛",
    penaltyReasons: [
      "学术论文 arXiv:2504.01382 戳穿 WebVoyager 89% 高分幻觉：一旦切到真实多约束站点 Online-Mind2Web 与登录/2FA/反爬环境，网页 Agent 真实成功率骤降",
      "生产级高昂视觉 Token 成本与网页间接提示注入风险尚未根治",
    ],
    summary: "WebVoyager 得分约 89.1%。研究团队换用多约束任务和轨迹验收后，成功率大跌。",
    data: "由 Magnus Müller 与 Gregor Zunic 发起的开源项目 browser-use/browser-use 于 2025 年 2 月 25 日通过 Launch HN 走红（259 赞、100 评），3 月 23 日完成 1,700 万美元种子轮融资（TechCrunch 报道），截至 2026 年 12 月 13 日 GitHub 已累计 123,345 Stars。项目早期凭借在 WebVoyager 基准达到约 89.1% 的成绩被视为 OpenAI Operator 的开源平替。然而 2025 年 4 月俄亥俄州立大学与 UC Berkeley 研究团队发表论文《An Illusion of Progress?》（arXiv:2504.01382）指出，WebVoyager 任务偏简单查询且依赖模型截图自判，当切换到更贴近生产的 Online-Mind2Web 与严格轨迹验收时，前沿 Web Agent 成功率出现断崖式下滑，在真实双因素认证、动态表单与反自动化校验面前尤为脆弱。",
    quip: "演示里机票都订好了，真跑还在点 Cookie 弹窗。",
    roast: "周末写个开源库一年干出 12.3 万颗星外加 1,700 万美元融资，把大厂几亿美金堆出来的浏览器 Agent 脸面按在地上摩擦。但如果你指望看着 WebVoyager 89% 的榜单分数就把它接进公司核心业务，现实会很快给你上一课。UC Berkeley 论文直接把窗户纸捅破了，查查机票翻翻维基百科个个是战神，真撞上登录态、二次验证、弹窗套弹窗和动态表单，成功率立马腰斩。当原型验证和公开页面采集利器真香，当无人值守生产基建还早着呢。",
    tags: ["12.3万星爆款", "YC1700万种子", "WebVoyager89%", "真实场景折损"],
    sources: [
      { sourceType: "github", label: "GitHub · browser-use/browser-use (123.3k Stars)", url: "https://github.com/browser-use/browser-use" },
      { sourceType: "benchmark", label: "arXiv:2504.01382 · An Illusion of Progress? (Online-Mind2Web)", url: "https://arxiv.org/abs/2504.01382" },
      { sourceType: "community", label: "TechCrunch · Browser Use 1700 万美元融资报道", url: "https://techcrunch.com/2025/03/23/browser-use-the-tool-making-it-easier-for-ai-agents-to-navigate-websites-raises-17m/" },
      { sourceType: "hn", label: "HN · Launch HN: Browser Use (259 pts / 100 cmts)", url: "https://news.ycombinator.com/item?id=43173378" },
      { sourceType: "official", label: "Fig Engineering · Browser-Use 失败模式剖析 (2026-06-26)", url: "https://www.fig.inc/blog/fixing-failures-in-browser-use/" },
    ],
    events: [
      ["2025-02-25", "Launch HN 引爆开源浏览器 Agent", "YC W25 亮相并快速席卷 GitHub，HN 获 259 赞。", { sourceType: "hn", label: "HN #43173378", url: "https://news.ycombinator.com/item?id=43173378" }, { category: "opensource" }],
      ["2025-03-23", "拿下 1,700 万美元种子轮", "Felicis 领投、Paul Graham 参投，瞄准托管云浏览器商业化。", { sourceType: "community", label: "TechCrunch · Browser Use $17M", url: "https://techcrunch.com/2025/03/23/browser-use-the-tool-making-it-easier-for-ai-agents-to-navigate-websites-raises-17m/" }, { category: "agent" }],
      ["2025-04-02", "顶会论文泼冷水：进步的幻觉", "arXiv:2504.01382 实测揭露 WebVoyager 过于乐观，真实多约束网站成功率大跌。", { sourceType: "benchmark", label: "arXiv:2504.01382", url: "https://arxiv.org/abs/2504.01382" }, { category: "agent", isBoomerang: true }],
      ["2026-06-26", "生产工程复盘：靠堆数据救不了失败率", "一线工程团队披露浏览器 Agent 真实长尾失误与上下文脆弱性。", { sourceType: "official", label: "Fig · Fixing Failures in Browser-Use", url: "https://www.fig.inc/blog/fixing-failures-in-browser-use/" }, { category: "agent", isBoomerang: true, summaryRoast: "演示里机票都订好了，真跑还在点 Cookie 弹窗。" }],
    ],
    danmakuSeeds: [
      "演示视频里丝滑订机票，真自己跑起来卡在 Cookie 弹窗点三分钟",
      "12 万星实至名归，但千万别拿它去碰自己登录的主号，风控分分钟教做人",
      "WebVoyager 89% 看着吓人，Online-Mind2Web 一测瞬间回原形",
      "写爬虫和公开数据原型真省事，只是截图喂大模型烧 Token 烧得肉疼",
    ],
  },
].map(item => ({
  summary: item.data, signals: [], tag: item.tier, ...item,
  score: computeDeterministicScore(item), sourceType: item.sourceType ?? inferSourceType(item.sources[0]),
  sources: item.sources.map(typedSource),
  sourceTypes: [...new Set(item.sources.map(inferSourceType))],
  events: item.events.map(([date, title, text, source, meta]) => {
    const link = typedSource(source);
    return [date, title, text, link, { ...meta, sourceType: meta?.sourceType ?? item.sourceType ?? link.sourceType }];
  }),
}));

export function buildAllAifindEntities(nodes, verdicts) {
  const ratings = new Map(verdicts.map(entry => [entry.nodeId, entry]));
  return flagships.concat(nodes.map(node => {
    const verdict = ratings.get(node.id);
    const research = typedSource(getNodeResearch(node));
    const sources = [research, ...(research.references || []), verdict?.source, ...(verdict?.communitySources || [])].filter(Boolean);
    const data = node.summary || facts[node.id].summary;
    const tierLabel = verdict ? getVerdictTier(verdict.tier).label : "未评级";
    const sourceType = node.sourceType ?? research.sourceType;
    const events = [[research.date, "首发来源", `${node.title}（${node.family} · ${research.kind}）`, research, { sourceType }]];
    if (verdict) {
      events.push(["2026-11-08", "编辑核查 · " + tierLabel, verdict.evidence, typedSource(verdict.source || research)]);
    }
    const uniqueSources = [...new Map(sources.map(s => [s.url, s])).values()].map(typedSource);
    return {
      id: node.id, node, verdict, name: node.title, short: node.title, aliases: node.family,
      score: null, tier: tierLabel, sourceType,
      data, roast: verdict?.review || data, quip: verdict?.review || data,
      tags: [node.family, node.stage], sources: uniqueSources,
      sourceTypes: [...new Set(uniqueSources.map(s => s.sourceType))],
      rows: [["发布日期", research.date], ["分类", node.family], ["发展阶段", node.stage]],
      events,
    };
  }));
}

export const TIMELINE_CATEGORIES = {
  all: "全部", milestone: "重磅里程碑", boomerang: "回旋镖打脸",
  opensource: "开源转折", model: "模型发布", agent: "Coding Agent",
};

const vendorRules = [
  [/minimax/i, "MiniMax"], [/anthropic|claude/i, "Anthropic"],
  [/^auto-gpt/i, "Auto-GPT"], [/openai|gpt|codex|^o[134]\b|deep research/i, "OpenAI"],
  [/kimi|moonshot/i, "Kimi"], [/deepseek/i, "DeepSeek"],
  [/google|gemini|antigravity|alphacode|alphaevolve/i, "Google"],
  [/cursor/i, "Cursor"], [/^github|copilot/i, "GitHub"], [/qwen|通义|阿里|qoder/i, "阿里"],
  [/字节|trae|bytedance/i, "字节"], [/glm|zcode/i, "智谱"], [/grok/i, "xAI"],
  [/replit/i, "Replit"], [/meta (muse|ranking)|code llama/i, "Meta"], [/kiro|amazon/i, "AWS"],
  [/mimo|xiaomi|小米/i, "小米"], [/devin|cognition|windsurf/i, "Cognition"],
  [/opencode/i, "OpenCode"], [/browser[- ]?use/i, "Browser Use"],
  [/perplexity/i, "Perplexity"], [/\bmcp\b|model context protocol/i, "MCP"],
];

function vendorFor(name, source) {
  return vendorRules.find(([pattern]) => pattern.test(name))?.[1]
    ?? vendorRules.find(([pattern]) => pattern.test(source.label))?.[1] ?? "其他";
}

const vendors = [...flagships.map(entity => entity.vendor ?? vendorFor(entity.name, entity.sources[0])),
  ...nodes.map(node => vendorFor(node.title, getNodeResearch(node)))];
const vendorCounts = new Map();
for (const vendor of vendors) vendorCounts.set(vendor, (vendorCounts.get(vendor) ?? 0) + 1);
export const TIMELINE_VENDORS = ["全部", ...[...vendorCounts.entries()]
  .filter(([vendor, count]) => vendor !== "其他" && (count > 1 || flagships.some(e => e.vendor === vendor)))
  .sort((left, right) => right[1] - left[1]).map(([vendor]) => vendor)];

function nodeCategory(node, source) {
  if (node.section === "models") return "model";
  if (node.section === "products") {
    return /Personal Agent|Work Agent|ChatGPT/.test(node.family) || node.title === "ChatGPT" ? "product" : "agent";
  }
  return source.sourceType === "github" ? "opensource" : "tech";
}

export function buildTimelineEvents(entities) {
  return entities.flatMap(entity => {
    const { node } = entity;
    const records = node ? entity.events.slice(0, 1) : entity.events;
    return records.map(([date, label, text, source, meta = {}]) => {
      const isBoomerang = meta.isBoomerang ?? false;
      const category = meta.category ?? (node ? nodeCategory(node, source) : isBoomerang ? "boomerang" : "milestone");
      const title = label.startsWith(entity.short) || label.startsWith(entity.vendor) ? label : `${entity.short} · ${label}`;
      return {
        id: `${entity.id}:${date}:${label}`, entityId: entity.id, entity,
        date, year: date.slice(0, 4), ym: date.includes("–") ? date.slice(0, 4) : date.slice(0, 7),
        title: node ? entity.name : title, launchId: meta.launchId,
        summaryData: node ? entity.data : text, summaryRoast: meta.summaryRoast ?? (node || entity.events.length === 1 ? entity.quip : text),
        category, vendor: entity.vendor ?? vendorFor(entity.name, source),
        isMilestone: !node || ["夯", "顶级"].includes(entity.tier), isBoomerang,
        sourceType: meta.sourceType ?? entity.sourceType ?? inferSourceType(source), source,
      };
    });
  }).sort((left, right) => right.date.localeCompare(left.date));
}

export function filterTimelineEvents(events, {
  newestFirst = true, milestonesOnly = true, category = "all", vendor = "全部", sourceType = "all", sourceTypes = [], query = "",
} = {}) {
  const term = query.trim().toLowerCase();
  const activeSources = sourceTypes.length ? sourceTypes : (sourceType !== "all" ? [sourceType] : []);
  const matches = events.filter(event => {
    if (milestonesOnly && !event.isMilestone) return false;
    if (vendor !== "全部" && event.vendor !== vendor) return false;
    if (activeSources.length && !activeSources.includes(event.sourceType)) return false;
    if (category === "milestone" && !event.isMilestone) return false;
    if (category === "boomerang" && !event.isBoomerang) return false;
    if (category === "opensource" && event.category !== "opensource" && event.sourceType !== "github"
      && !(event.entity.node && /开源/.test(event.title + event.summaryData))) return false;
    if (["model", "agent"].includes(category) && event.category !== category) return false;
    return !term || [event.title, event.summaryData, event.summaryRoast, event.vendor, event.entity.name, event.entity.aliases, event.date, event.source.label]
      .join(" ").toLowerCase().includes(term);
  });
  // Prefer the dossier when both accounts of a launch pass the active filters.
  const covered = new Set(matches.map(event => event.launchId).filter(Boolean));
  const visible = matches.filter(event => !covered.has(event.entityId));
  return newestFirst ? visible : visible.reverse();
}

export const presets = [
  ["claude-code-harness", "openai-codex-astra"],
  ["deepseek-v4-harness", "qwen-open-ecosystem"],
  ["cursor-ultra", "opencode-byok-wave"],
  ["kimi-3-1-pro", "minimax-m4"],
];

export const headlines = [
  { id: "minimax-m4", title: "MiniMax M4 26 天三重反转：民办 Seed → ICU 健美王 → 一周暂停开源", dates: ["11-17", "12-04", "12-13"] },
  { id: "google-gemini-antigravity", title: "Google Gemini 4 三连 HN 热榜：停服旧 CLI 后推出 Neon", dates: ["05-19", "09-30", "11-18"] },
  { id: "claude-code-harness", title: "Anthropic Claude Code 封堵第三方壳连环回旋镖", dates: ["01-15", "02-19", "03-19", "04-21"] },
  { id: "meta-llama-4-maverick", title: "Meta Llama 4 LMArena 特供版刷榜跌至第 32 名", dates: ["04-05", "04-08", "04-11"] },
  { id: "perplexity-stealth-crawl", title: "Perplexity 隐身爬虫被 Cloudflare 实锤挂名", dates: ["08-04", "08-05"] },
  { id: "cursor-ultra", title: "Cursor $200 Ultra 31 模型探活 27 个被拦截", dates: ["06-17", "07-04", "12-13"] },
];

const featuredSeeds = [
  ["cursor-ultra", 2], ["claude-code-harness", 1], ["openai-codex-astra", 2],
  ["deepseek-v4-harness", 1], ["google-gemini-antigravity", 0], ["xiaomi-mimo", 0], ["qwen-open-ecosystem", 1],
  ["xai-grok-4-series", 0], ["opencode-byok-wave", 3], ["browser-use-agent", 0],
];
export const comments = [
  ...featuredSeeds.map(([id, index]) => {
    const entity = flagships.find(e => e.id === id);
    return [entity.danmakuSeeds[index], "?view=dossier&entity=" + id];
  }),
  ["合着你是月之暗面，真干活的躲月之明面去了。", ride.url],
  ["Minimax王朝了", "https://x.com/cryptoxiao/status/2131321378725105685"],
  ["但我还是去测了下，结果发现并非路边。", wan.url],
  ["首先，我需要向闫俊杰阁下道歉。", m4.url],
];

export const scoreLabel = entity => entity.score?.toFixed(1) ?? entity.tier;
const normalize = s => s.toLowerCase().replace(/[\s.\-_]/g, "");
export function searchEntities(entities, query) {
  const term = normalize(query);
  const rank = e => {
    const names = [e.name, e.short, e.id].map(normalize);
    if (names.includes(term) || (!e.node && e.aliases.split(" ").map(normalize).includes(term))) return 0;
    if (names.some(name => name.includes(term))) return 1;
    return normalize(e.aliases + e.tier).includes(term) ? 2 : 3;
  };
  return entities.filter(e => rank(e) < 3).sort((a, b) => rank(a) - rank(b));
}

export function buildDuelPair(a, b) {
  const scored = a.score != null && b.score != null;
  const delta = scored ? round1(Math.abs(a.score - b.score)) : null;
  const winner = delta ? (a.score > b.score ? a : b) : null;
  const row = (label, value, max = 100) => [label, value(a), value(b), max];
  let rows = [
    row("档案分", e => e.score), row("基础分", e => e.baseScore), row("扣分", e => e.penalties ? totalPenalty(e) : null),
    row("来源数", e => e.sources.length, Math.max(a.sources.length, b.sources.length)),
  ];
  const roast = a.quip + " " + b.quip;
  const data = [a, b].map(e => e.short + " · " + (e.summary ?? e.data)).join(" ");
  if (!scored) {
    rows = [row("来源数", e => e.sources.length, Math.max(a.sources.length, b.sources.length)),
      row("讨论原链", e => e.verdict?.communitySources.length || 0, Math.max(1, ...[a,b].map(e => e.verdict?.communitySources.length || 0))),
      row("反方意见", e => Number(!!e.verdict?.opposition), 1), row("时间记录", e => e.events.length, Math.max(a.events.length, b.events.length))];
  }
  return { a, b, delta, winner, rows, data, roast };
}
