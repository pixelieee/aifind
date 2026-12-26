import facts from "../../nodeEditorialFacts.json" with { type: "json" };
import nodes from "../../nodes.json" with { type: "json" };
import { getNodeResearch } from "../../nodeSources.js";
import { getVerdictTier } from "../../verdicts.js";
import { models } from "./models.js";
import { harnesses } from "./harnesses.js";
import { ides } from "./ides.js";
import { infra } from "./infra.js";
import { inferSourceType, canonicalSourceType } from "./sources.js";
import { validateSelfTests, SELF_TESTS } from "./selfTests.js";
import { inferVerdictTrack } from "./ranking.js";
import { DUEL_PRESETS, TIER_RANKINGS } from "./tiers.js";

export { bills } from "./models.js";
export { ENTITY_TYPES, SOURCE_TYPES, inferSourceType, matchesSourceType } from "./sources.js";
export { SELF_TESTS, validateSelfTest, validateSelfTests } from "./selfTests.js";
export { inferVerdictTrack, buildTierRankingEntries } from "./ranking.js";
export { DUEL_PRESETS, TIER_RANKINGS } from "./tiers.js";

export const AI_SLOP_BLACKLIST = /综上(?:所述)|值得(?:注意的是|深思)|归根(?:结底)|(?:先说结论|核心是|现实是|问题在于)\s*[:：]|不[是][^。！？\n]*而[是]|与其[说][^。！？\n]*不如[说]|赋[能]|生态[闭]环|颠覆[性]突破|太[炸]裂了|建议[收]藏|闭眼[冲]/u;

const round1 = n => Math.round(Number(n.toFixed(6)) * 10) / 10;
export const totalPenalty = entity => round1((entity.penalties || []).reduce((sum, value) => sum + value, 0));
export function computeDeterministicScore({ baseScore, penalties = [] }) {
  const total = penalties.reduce((sum, value) => sum + value, 0);
  return Math.max(0, Math.min(100, round1(baseScore - total)));
}

function typedSource(source, selfTest) {
  const sourceType = inferSourceType(source);
  if (sourceType === "self_test" && !selfTest) return null;
  return { ...source, sourceType };
}

function evidenceType(type, fallback, selfTest) {
  const canonical = canonicalSourceType(type);
  return canonical === "self_test" && !selfTest ? fallback : canonical ?? fallback;
}

function hydrateFlagship(item) {
  const selfTests = validateSelfTests(SELF_TESTS[item.id]);
  const selfTest = selfTests[0] ?? null;
  const sources = item.sources.map(source => typedSource(source, selfTest)).filter(Boolean);
  const events = [];
  for (const [date, title, text, source, meta] of item.events) {
    const link = typedSource(source, selfTest);
    if (!link) continue;
    const sourceType = evidenceType(meta?.sourceType ?? item.sourceType, link.sourceType, selfTest);
    events.push([date, title, text, link, { ...meta, sourceType }]);
  }
  return {
    summary: item.data, signals: [], tag: item.tier, ...item,
    score: computeDeterministicScore(item), selfTest, selfTests,
    sourceType: evidenceType(item.sourceType, sources[0]?.sourceType, selfTest),
    sourceTypes: [...new Set(sources.map(source => source.sourceType))], sources, events,
  };
}

export const flagships = [...models, ...harnesses, ...ides, ...infra].map(hydrateFlagship);

export function buildAllAifindEntities(nodes, verdicts) {
  const ratings = new Map(verdicts.map(entry => [entry.nodeId, entry]));
  return flagships.concat(nodes.map(node => {
    const verdict = ratings.get(node.id);
    const research = typedSource(getNodeResearch(node));
    const sources = [research, ...(research.references || []), verdict?.source, ...(verdict?.communitySources || [])].filter(Boolean);
    const data = node.summary || facts[node.id].summary;
    const tierLabel = verdict ? getVerdictTier(verdict.tier).label : "未评级";
    const sourceType = evidenceType(node.sourceType, research.sourceType);
    const events = [[research.date, "首发来源", `${node.title}（${node.family} · ${research.kind}）`, research, { sourceType }]];
    if (verdict) {
      events.push(["2026-11-08", "编辑核查 · " + tierLabel, verdict.evidence, typedSource(verdict.source ?? research) ?? research]);
    }
    const uniqueSources = [...new Map(sources.map(s => [s.url, s])).values()].map(source => typedSource(source)).filter(Boolean);
    return {
      id: node.id, node, verdict, entityType: inferVerdictTrack(node), name: node.title, short: node.title, aliases: node.family,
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
  [/mistral/i, "Mistral"], [/stepfun|阶跃/i, "阶跃星辰"], [/zed/i, "Zed"],
  [/cline/i, "Cline"], [/roo/i, "Roo Code"], [/aider/i, "Aider"],
  [/continue/i, "Continue"], [/hermes|nous/i, "Nous"], [/^pi\b/i, "Pi"],
  [/openhands/i, "OpenHands"], [/swe-agent/i, "SWE-agent"], [/pure agent/i, "Pure Agent"],
  [/openrouter/i, "OpenRouter"], [/huggingface/i, "HuggingFace"], [/vercel|v0/i, "Vercel"],
  [/lmarena/i, "LMArena"],
];

function vendorFor(name, source) {
  return vendorRules.find(([pattern]) => pattern.test(name))?.[1]
    ?? vendorRules.find(([pattern]) => pattern.test(source?.label || ""))?.[1] ?? "其他";
}

function normalizeVendor(entity) {
  const probe = `${entity.vendor ?? ""} ${entity.name ?? ""}`;
  const matched = vendorRules.find(([pattern]) => pattern.test(probe))?.[1];
  return matched ?? entity.vendor ?? vendorFor(entity.name, entity.sources?.[0]);
}

const vendors = [...flagships.map(normalizeVendor),
  ...nodes.map(node => vendorFor(node.title, getNodeResearch(node)))];
const vendorCounts = new Map();
for (const vendor of vendors) vendorCounts.set(vendor, (vendorCounts.get(vendor) ?? 0) + 1);
export const TIMELINE_VENDORS = ["全部", ...[...vendorCounts.entries()]
  .filter(([vendor, count]) => vendor !== "其他" && (count > 1 || flagships.some(e => normalizeVendor(e) === vendor)))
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
        category, vendor: node ? vendorFor(entity.name, source) : normalizeVendor(entity),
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
  const activeSources = (sourceTypes.length ? sourceTypes : sourceType === "all" ? [] : [sourceType]).map(canonicalSourceType);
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

export const presets = DUEL_PRESETS.map(entry => [entry.a, entry.b]);

export const headlines = [
  { id: "claude-5-6", title: "Claude 5.6 双面分化：医疗榜涨 14 分、DeepRSI 1987 Elo 领跑，护栏误杀与 JSON 强保证回退引发热议", dates: ["12-21", "12-25"] },
  { id: "deepseek-v4-1-flash-1214", tag: "最新开源热点", title: "DeepSeek-V4.1-Flash-1214 发布：一毛五开源权重塞进并行工具、电脑操控与昇腾 950DT 联训", dates: ["09-10", "10-17", "12-14"] },
  { id: "minimax-m4", title: "MiniMax M4 26 天三重反转：民办 Seed → ICU 健美王 → 一周暂停开源", dates: ["11-17", "12-04", "12-13"] },
  { id: "gemini-4", tag: "热点连发", title: "Gemini 4 两个月连发三款模型，Argon 与 Neon 均破千赞", dates: ["09-30", "11-12", "11-18"] },
  { id: "claude-code", title: "Anthropic Claude Code 封堵第三方壳连环回旋镖", dates: ["01-15", "02-19", "03-19", "04-21"] },
  { id: "llama-4", title: "Meta Llama 4 LMArena 特供版刷榜跌至第 32 名", dates: ["04-05", "04-08", "04-11"] },
  { id: "cursor", title: "Cursor $200 Ultra 31 模型探活 27 个被拦截", dates: ["06-17", "07-04", "12-13"] },
];

const featuredSeeds = [
  ["deepseek-v4-1-flash-1214", 0], ["cursor", 0], ["claude-code", 0], ["gpt-6-3-astra", 0],
  ["gemini-4", 0], ["mimo-v2-6", 0], ["qwen-3", 0],
  ["grok-4", 0], ["opencode", 0], ["browser-use", 0],
];
export const comments = [
  ...featuredSeeds.map(([id, index]) => {
    const entity = flagships.find(e => e.id === id);
    return [entity.danmakuSeeds[index], "?view=dossier&entity=" + id];
  }),
  ["合着你是月之暗面，真干活的躲月之明面去了。", "https://funeralai.substack.com/p/kimi-533"],
  ["Minimax王朝了", "https://x.com/cryptoxiao/status/2131321378725105685"],
  ["但我还是去测了下，结果发现并非路边。", "https://funeralai.substack.com/p/happywan"],
  ["首先，我需要向闫俊杰阁下道歉。", "https://funeralai.substack.com/p/minimax-c10"],
];

export const scoreLabel = entity => entity.score?.toFixed(1) ?? entity.tier;
const normalize = s => s.toLowerCase().replace(/[\s.\-_]/g, "");
export function searchEntities(entities, query) {
  const term = normalize(query);
  const rank = e => {
    const names = [e.name, e.short, e.id].map(normalize);
    if (names.includes(term) || (!e.node && e.aliases.split(" ").map(normalize).includes(term))) return 0;
    if (names.some(name => name.includes(term))) return 1;
    return normalize([e.aliases, e.tier, e.vendor, ...e.tags].join(" ")).includes(term) ? 2 : 3;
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
