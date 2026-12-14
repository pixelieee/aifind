export const ENTITY_TYPES = {
  model: "底座模型", harness: "Harness & CLI", ide: "AI IDE", infra: "协议与生态",
};

export const SOURCE_TYPES = {
  official: "官方实锤",
  openrouter: "OpenRouter",
  huggingface: "HuggingFace",
  x_pulse: "X 现场",
  github: "GitHub",
  benchmark: "公开榜",
  hn_reddit: "HN/Reddit",
  commentary: "社区锐评",
  self_test: "自家实测",
};

const aliases = { hn: "hn_reddit", lab: "self_test", community: "commentary" };
export function canonicalSourceType(type) {
  return Object.hasOwn(aliases, type) ? aliases[type] : type;
}

function parseHost(url) {
  try { return new URL(url).hostname; } catch { return ""; }
}

export function inferSourceType(source) {
  const type = canonicalSourceType(source?.sourceType);
  if (Object.hasOwn(SOURCE_TYPES, type)) return type;

  const url = typeof source === "string" ? source : source?.url || "";
  const host = parseHost(url);
  if (/(^|\.)openrouter\.ai$/.test(host)) return "openrouter";
  if (/(^|\.)huggingface\.co$/.test(host)) return "huggingface";
  if (/(^|\.)(x\.com|twitter\.com)$/.test(host)) return "x_pulse";
  if (/(^|\.)(news\.ycombinator\.com|reddit\.com)$/.test(host)) return "hn_reddit";
  if (/(^|\.)github\.com$/.test(host)) {
    return /^\/[^/]+\/(miu-life-bench|swe-?bench|livebench|osworld)\b/i.test(new URL(url).pathname) ? "benchmark" : "github";
  }
  if (/(^|\.)(livebench|swe-?bench|lmarena|artificialanalysis|osworld|miu-life-bench)\.|(^|\.)vals\.ai$/.test(host)) return "benchmark";
  if (/(^|\.)(substack\.com|zhihu\.com|community\.openai\.com|wired\.com|theverge\.com|techcrunch\.com|reuters\.com|jiqizhixin\.com|qbitai\.com)$/.test(host)) return "commentary";
  if (/(^|\.)(arxiv\.org|nature\.com|linuxfoundation\.org|github\.blog|openai\.com|anthropic\.com|google|google\.com|deepseek\.com|kimi\.com|kimi\.ai|cursor\.com|z\.ai|x\.ai|minimax\.io|mimo\.xiaomi\.com|wan\.video|qwen\.ai|qwenlm\.github\.io|fb\.com|typesafe\.ai|manus\.im|wabi\.ai)$/.test(host)
    || /^(blog|docs|news|changelog)\./.test(host)) return "official";

  const label = [source?.kind, source?.label].join(" ");
  if (/livebench|swe[- ]?bench|lmarena|miu[- ]?life[- ]?bench|artificial ?analysis|osworld|公开榜/i.test(label)) return "benchmark";
  if (/官方|论文|开放标准|项目资料|official|system card|changelog|\bdocs\b|\bblog\b|\bnews\b/i.test(label)) return "official";
  return "commentary";
}

export function matchesSourceType(entity, type) {
  if (type === "all") return true;
  const target = canonicalSourceType(type);
  return canonicalSourceType(entity.sourceType) === target
    || entity.sourceTypes?.some(value => canonicalSourceType(value) === target)
    || !!entity.sources?.some(source => inferSourceType(source) === target);
}
