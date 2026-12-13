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

export function inferSourceType(source) {
  if (Object.hasOwn(SOURCE_TYPES, source?.sourceType)) return source.sourceType;
  const url = typeof source === "string" ? source : source?.url || "";
  const host = URL.canParse(url) ? new URL(url).hostname : "";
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
const ipo = article("Anthropic 上市争议", "anthropicai");
const ride = article("Kimi 与 Astra 同题实测", "kimi-533");
const wan = article("HappyWan 长镜头实测", "happywan");
const seed = article("字节的九人直报", "0ea");
const qwen = article("K3 与 Qwen 实测", "kimi-flash");
const bench = { label: "MiuLifeBench", url: "https://github.com/js8544/miu-life-bench-lite", sourceType: "benchmark" };
export const bills = [["MiniMax M4", 22], ["GPT-6.2 Astra", 93], ["Claude Fable 5.2", 202]];
const sceneTests = ["复杂场景一致性", "外包 / 插件透明度", "C 端日常可用性", "整活性价比与中文理解"];
const scene = values => values.map((value, i) => [sceneTests[i], value, 100]);

export const flagships = [
  {
    id: "minimax-m4", name: "MiniMax M4", short: "MiniMax", aliases: "稀宇 M4 闫俊杰",
    tier: "ICU 健美王", baseScore: 91, penalties: [6.4],
    data: "MiuLifeBench 18/23，开源第 1。加上分寸校验，剩 12/23。单轮 22 元。",
    quip: "22 块跑完一轮。票订好了，家庭群比你先知道。",
    roast: "之前全网都在劝闫俊杰赶紧蒸点别干成「民办 Seed」，结果人从 ICU 推出来直接掏了套 3T 真肌肉，MiuLifeBench 22 块钱跑赢一堆百元闭源旗舰。就是思考太爱给自己加戏，动不动吐 13 万 Token 等到人睡着，订完票还自作主张先往家庭群里发。更乐的是前脚全网为开源干杯，后脚一周不到又搬出安全理由把开源按了暂停。",
    pr: [["出于安全与合规考量暂缓开源", "刚做出成绩，一周内直接按暂停。"], ["深度推理强化", "单题平均 188 秒 / 13.3 万 Token，拖垮体感。"]],
    tags: ["不蒸馏硬刚", "价格屠夫", "雷霆大思考", "一周变脸"],
    signals: [["任务完成", 18, 23], ["分寸校验", 12, 23], ["冒号率", 53.6, 100, "%"], ["真人参照", 16, 100, "%"], ["单题秒数", 188, 200, " 秒"], ["万 Token", 13.3, 15, " 万"]],
    rows: [["平均每题", "188 秒 / 13.3 万 Token"], ["中文写作冒号率", "53.6% · 真人 16%"], ["吞吐 · 100 TPS", "华为 950DT 达 GB300 跑 Kimi K3.1 的 3 倍"]],
    risk: "擅改会议时间，订票后先发家庭群。分寸校验少过 6 题，单题平均等 188 秒。",
    sources: [bench, m4, article("中文写作自然度", "a4d")], bill: 22,
    events: [
      ["2026-11-17", "唱衰暴论", "市值跌向 50 亿美元，圈内拿「民办 Seed」开涮。", { label: "当日原帖", url: "https://x.com/Entertheriver/status/2122545270353440944" }, { summaryRoast: "人还没交卷，外号已经起好了。" }],
      ["2026-12-04", "第一轮打脸 · 真香复活", "M4 发布当晚实测开源第一，唱衰的人连夜写长文道歉。", m4, { category: "opensource", isBoomerang: true, summaryRoast: "22 块跑出开源第一，唱衰的人连夜补了篇道歉信。" }],
      ["2026-12-13", "第二轮回旋镖 · 开源变脸", "据原帖，发布一周后因密码分析风险暂停开源，内部版 MIM 改为实名审批内测。", { label: "开源争议原帖", url: "https://x.com/KernelAILab/status/2131937980059378146" }, { category: "opensource", isBoomerang: true, summaryRoast: "开源的庆功酒还没喝完，门口先摆上了实名审批表。" }],
    ],
  },
  {
    id: "anthropic", name: "Anthropic", short: "Anthropic", aliases: "Claude Fable 5.2 IPO",
    tier: "技术大爹 · 运营公敌", baseScore: 91, penalties: [14.8],
    data: "Fable 5.2 拿下 21/23，单轮 202 元，三款里最贵。能力 95，口碑 48。",
    quip: "21 道题做对了，明早醒来号还在不在？",
    roast: "模型写代码和长程 Agent 手感依然是第一梯队，没人能嘴硬。但公司气质越来越像手握赎罪券的硅谷教廷。嘴上天天喊 AI 要毁灭白领、呼吁监管开源，转头 IPO 当天 7 位联创套现近 20 亿美元。对普通开发者最实在的体感就两条，贵，以及不知道明天早上醒来号还在不在。",
    pr: [["呼吁对前沿开源加强安全监管", "拿安全叙事卡同行的开源竞争。"], ["风控合规审查", "高频封号，申诉无门。"]],
    tags: ["代码手感", "封号潮", "安全争议", "IPO 套现"],
    signals: [["能力", 95, 100], ["口碑", 48, 100], ["Fable 5.2", 21, 23], ["捐股承诺", 80, 100, "%"]],
    rows: [["Fable 5.2", "21/23 · 并列第一"], ["能力 / 口碑", "95 / 48"], ["IPO 争议", "据报道，7 位联创套现近 20 亿美元，捐股承诺自愿可撤销。"]],
    risk: "单轮 202 元。高频封号潮与申诉困难拖低口碑。",
    sources: [ipo, bench, m4], bill: 202,
    events: [
      ["2023–2025", "昔日宣言", "7 位联创签署捐出 80% 股权的承诺。", ipo],
      ["2026-11-27", "现实打脸", "文章称上市首日创始团队套现近 20 亿美元，捐款承诺纯属自愿、随时可撤销。", ipo, { isBoomerang: true, summaryRoast: "捐股承诺能撤，按报道，上市首日的近 20 亿美元已经落袋。" }],
    ],
  },
  {
    id: "chatgpt-6-astra", name: "ChatGPT 6 Astra", short: "Astra", aliases: "OpenAI GPT-6.2",
    tier: "场景老手 · 偷头骑手", baseScore: 90, penalties: [3.6],
    data: "场景一致性 88，日常可用性 90。先找车再骑行，人物素材取自开源扫描模型。",
    quip: "重庆筒子楼搭对了，外卖员顶着网上捡的开源脑袋。",
    roast: "知道先找车再骑，场景逻辑比 Kimi 稳。镜头一转，重庆筒子楼里送外卖的，顶了颗网上扒来的欧美白男头。车找对了，人找错了。",
    pr: [["角色资产复用", "外卖小哥的头从开源库里捡。"]], tags: ["先找车再骑", "开源头像"],
    signals: scene([88, 80, 90, 78]), rows: [["骑行顺序", "先找车再出发"], ["人物素材", "开源人头扫描模型"]],
    risk: "送外卖的场景用了与当地背景不搭的开源头像。",
    sources: [ride, m4], bill: 93,
    events: [["2026-11-13", "骑手穿帮", "场景顺序合理，重庆骑手的头像却来自海外开源素材。", ride, { isBoomerang: true }]],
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
    sources: [ride], events: [["2026-11-13", "宣传片穿帮", "主角凭空掏车，精细建模疑似调用 Tripo。", ride, { isBoomerang: true }]],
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
    sources: [wan], events: [["2026-12-09", "嘴硬真香", "本来打算跳过，实测长镜头连贯，价格约为 Seedance 2.5 的三分之一。", wan, { isBoomerang: true }]],
  },
  {
    id: "bytedance-seed", name: "字节 Seed", short: "Seed", aliases: "ByteDance 梁汝波 字节跳动",
    tier: "砍层救火 · 9 人直报", baseScore: 79, penalties: [10.5],
    data: "9 个细分方向直接向梁汝波汇报，取消中间调度层，减少上下文损耗。",
    quip: "九个人直报，调度层砍了，梁汝波自己当总调度。",
    roast: "预训练、RL、多模态，九路人马直通梁汝波。中间调度层一撤，老板亲自接上下文。这回消息少倒几手，成绩单还得另交。",
    pr: [["缩短汇报链路", "砍掉中间层，九个人直接找老板。"]], tags: ["九人直报", "砍调度层"],
    signals: [["直报方向", 9, 10, " 个"]], rows: [["直报人数", "9 人"], ["汇报对象", "梁汝波"]],
    risk: "直报调整有记录，调整后的模型成绩尚无同题对照。",
    sources: [seed], events: [["2026-12-08", "砍层救火", "预训练、RL、多模态等九个方向改为直接汇报。", seed]],
  },
  {
    id: "qwen-3-8-max", name: "Qwen 3.8-Max", short: "Qwen", aliases: "通义千问 阿里",
    tier: "低调交卷 · 实测打平 K3", baseScore: 83, penalties: [2.2],
    data: "测评者将 Qwen 3.8-Max 与 K3 放在同一能力水平，前端场景除外。",
    quip: "宣传声量没打过，卷子交上来，前端以外跟 K3 坐一桌。",
    roast: "同一时间发模型，热闹都归了 Kimi。把宣传片关了再看卷子，除了前端，Qwen 和 K3 还真坐在一桌。",
    pr: [["同级表现", "把前端这科单拎出来再谈。"]], tags: ["低调交卷", "对照 K3"],
    signals: [], rows: [["对照模型", "K3"], ["例外", "前端场景"]],
    risk: "前端场景单列，逐题通过数未披露。",
    sources: [qwen], events: [["2026-11-10", "同题交卷", "除前端场景外，实测与 K3 处于同一水平。", qwen]],
  },
].map(item => ({
  ...item, score: computeDeterministicScore(item), sourceType: item.sourceType ?? inferSourceType(item.sources[0]),
  sources: item.sources.map(typedSource),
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
    return {
      id: node.id, node, verdict, name: node.title, short: node.title, aliases: node.family,
      score: null, tier: tierLabel, sourceType,
      data, roast: verdict?.review || data, quip: verdict?.review || data,
      tags: [node.family, node.stage], sources: [...new Map(sources.map(s => [s.url, s])).values()].map(typedSource),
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
];

function vendorFor(name, source) {
  return vendorRules.find(([pattern]) => pattern.test(name))?.[1]
    ?? vendorRules.find(([pattern]) => pattern.test(source.label))?.[1] ?? "其他";
}

const vendors = [...flagships.map(entity => vendorFor(entity.name, entity.sources[0])),
  ...nodes.map(node => vendorFor(node.title, getNodeResearch(node)))];
export const TIMELINE_VENDORS = ["全部", ...Object.entries(Object.groupBy(vendors, vendor => vendor))
  .filter(([vendor, items]) => vendor !== "其他" && items.length > 1)
  .sort((left, right) => right[1].length - left[1].length).map(([vendor]) => vendor)];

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
    const records = node ? entity.events.slice(0, 1) : entity.events.filter(([date]) => /^\d{4}-\d{2}-\d{2}$/.test(date));
    return records.map(([date, label, text, source, meta = {}]) => {
      const isBoomerang = meta.isBoomerang ?? false;
      const category = meta.category ?? (node ? nodeCategory(node, source) : isBoomerang ? "boomerang" : "milestone");
      return {
        id: `${entity.id}:${date}:${label}`, entityId: entity.id, entity,
        date, year: date.slice(0, 4), ym: date.slice(0, 7),
        title: node ? entity.name : `${entity.name} · ${label}`,
        summaryData: node ? entity.data : text, summaryRoast: meta.summaryRoast ?? entity.quip,
        category, vendor: entity.vendor ?? vendorFor(entity.name, source),
        isMilestone: !node || ["夯", "顶级"].includes(entity.tier), isBoomerang,
        sourceType: meta.sourceType ?? entity.sourceType ?? inferSourceType(source), source,
      };
    });
  }).sort((left, right) => right.date.localeCompare(left.date));
}

export function filterTimelineEvents(events, {
  newestFirst = true, milestonesOnly = true, category = "all", vendor = "全部", sourceType = "all", query = "",
} = {}) {
  const term = query.trim().toLowerCase();
  const matches = events.filter(event => {
    if (milestonesOnly && !event.isMilestone) return false;
    if (vendor !== "全部" && event.vendor !== vendor) return false;
    if (sourceType !== "all" && event.sourceType !== sourceType) return false;
    if (category === "milestone" && !event.isMilestone) return false;
    if (category === "boomerang" && !event.isBoomerang) return false;
    if (category === "opensource" && event.category !== "opensource" && event.sourceType !== "github"
      && !(event.entity.node && /开源/.test(event.title + event.summaryData))) return false;
    if (["model", "agent"].includes(category) && event.category !== category) return false;
    return !term || [event.title, event.summaryData, event.summaryRoast, event.vendor, event.entity.aliases, event.date, event.source.label]
      .join(" ").toLowerCase().includes(term);
  });
  return newestFirst ? matches : matches.reverse();
}

export const presets = [
  ["kimi-3-1-pro", "chatgpt-6-astra"],
  ["minimax-m4", "anthropic"],
  ["happywan", "bytedance-seed"],
];

export const headlines = [
  { id: "minimax-m4", title: "MiniMax M4 26 天三重反转：民办 Seed → ICU 健美王 → 一周暂停开源", dates: ["11-17", "12-04", "12-13"] },
  { id: "anthropic", title: "Anthropic IPO 拆皮：7 位联创套现近 20 亿美元，捐股承诺可撤销", dates: ["2023–25", "11-27"] },
  { id: "kimi-3-1-pro", title: "Kimi vs Astra 3D 喜剧对线：一个随地掏车，一个借头送外卖", dates: ["11-13", "Δ 7.3"] },
];

export const comments = [
  ["合着你是月之暗面，真干活的躲月之明面去了。", ride.url],
  ["Minimax王朝了", "https://x.com/cryptoxiao/status/2131321378725105685"],
  ["但我还是去测了下，结果发现并非路边。", wan.url],
  ["这也很难用「不蒸馏」当借口。", seed.url],
  ["首先，我需要向闫俊杰阁下道歉。", m4.url],
];

export const scoreLabel = entity => entity.score?.toFixed(1) ?? entity.tier;
const normalize = s => s.toLowerCase().replace(/[\s.\-_]/g, "");
export function searchEntities(entities, query) {
  const term = normalize(query);
  const rank = e => {
    const names = [e.name, e.short, e.id].map(normalize);
    if (names.includes(term)) return 0;
    if (names.some(name => name.includes(term))) return 1;
    return normalize(e.aliases + e.tier).includes(term) ? 2 : 3;
  };
  return entities.filter(e => rank(e) < 3).sort((a, b) => rank(a) - rank(b));
}

export function buildDuelPair(a, b) {
  const scored = a.score != null && b.score != null;
  const delta = scored ? round1(Math.abs(a.score - b.score)) : null;
  const winner = delta ? (a.score > b.score ? a : b) : null;
  const preset = presets.findIndex(ids => ids.includes(a.id) && ids.includes(b.id));
  const row = (label, value, max = 100) => [label, value(a), value(b), max];
  let rows = [
    row("档案分", e => e.score), row("基础分", e => e.baseScore), row("扣分", e => e.penalties ? totalPenalty(e) : null),
    row("来源数", e => e.sources.length, Math.max(a.sources.length, b.sources.length)),
  ];
  let roast = a.quip + " " + b.quip;
  let data = a.data + " " + b.data;
  if (preset === 0) {
    rows = sceneTests.map((label, i) => row(label, e => e.signals[i][1]));
    roast = "宣传片剪得像 3A 游戏大厂，真拉到同一道题下跑 3 小时，俩大聪明各演各的喜剧。Kimi 的高模疑似外包给 Tripo，脸是写实大片、船是积木悬浮、主角兜里随地掏出折叠车。ChatGPT 场景逻辑更稳，但懒到上网扒了个开源欧美白男头模型丢进重庆筒子楼送外卖。看金融与长程文档 Kimi 确有进步，但看宣传片掏钱之前，先看清到底谁在干活。";
    data = "Astra 在场景一致性、插件透明度和日常可用性三项领先。Kimi 在整活性价比与中文理解一项以 85 比 78 领先。";
  } else if (preset === 1) {
    rows = [rows[0], row("任务 / 23", e => e.id === "anthropic" ? 21 : 18, 23), row("单轮 / 元", e => e.bill, 202), row("分寸校验 / 23", e => e.id === "anthropic" ? null : 12, 23)];
    data = "Fable 5.2 多完成 3 题，单轮多花 180 元。Fable 的分寸校验成绩未披露。";
    roast = "M4 先把行程发家庭群，Fable 多答对三题，多收你 180 块。";
  } else if (preset === 2) {
    data = "HappyWan 对照的是 Seedance 2.5 的价格与运镜。字节 Seed 档案记录组织调整，两者没有同题胜率。";
  } else if (!scored) {
    rows = [row("来源数", e => e.sources.length, Math.max(a.sources.length, b.sources.length)),
      row("讨论原链", e => e.verdict?.communitySources.length || 0, Math.max(1, ...[a,b].map(e => e.verdict?.communitySources.length || 0))),
      row("反方意见", e => Number(!!e.verdict?.opposition), 1), row("时间记录", e => e.events.length, Math.max(a.events.length, b.events.length))];
  }
  return { a, b, delta, winner, rows, data, roast };
}
