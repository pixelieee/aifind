import { presets } from "./aifindData.js";

export const views = { aifind: "发现广场", timeline: "时间线", tree: "演进树", dossier: "实体档案", pk: "PK 对线", verdict: "从夯到拉", index: "全量图鉴" };

const legacyIds = new Map([
  ["anthropic", "claude-code"],
  ["claude-code-harness", "claude-code"],
  ["chatgpt-6-astra", "gpt-6-3-astra"],
  ["openai-codex-astra", "gpt-6-3-astra"],
  ["google-gemini-antigravity", "gemini-4"],
  ["google-antigravity", "antigravity"],
  ["deepseek-v4-harness", "deepseek-v4"],
  ["qwen-3-8-max", "qwen-3"],
  ["qwen-open-ecosystem", "qwen-3"],
  ["bytedance-trae-seed", "trae"],
  ["trae-ide", "trae"],
  ["doubao-seed", "bytedance-seed"],
  ["cognition-devin-windsurf", "devin"],
  ["cognition-devin", "devin"],
  ["windsurf-ide", "windsurf"],
  ["cursor-ultra", "cursor"],
  ["opencode-byok-wave", "opencode"],
  ["xai-grok-4-series", "grok-4"],
  ["meta-llama-4-maverick", "llama-4"],
  ["zhipu-glm-5", "glm-5"],
  ["kimi-3-1-pro", "kimi-k3"],
  ["xiaomi-mimo", "mimo-v2-6"],
  ["happywan", "wan-video"],
  ["mcp-protocol-ecosystem", "mcp"],
  ["perplexity-stealth-crawl", "perplexity"],
  ["browser-use-agent", "browser-use"],
]);
const resolveId = id => legacyIds.get(id) ?? id;

export function decodeRoute(search, byId) {
  const params = new URLSearchParams(search);
  const id = resolveId(params.get("entity"));
  const pk = params.get("pk")?.split(",").map(resolveId) || [];
  const node = params.get("node");
  const view = params.get("view");
  return {
    view: view === "panorama" || Object.hasOwn(views, view) ? view : byId.get(node)?.node ? "index" : "aifind",
    entity: byId.has(id) ? id : "minimax-m4",
    mode: params.get("mode") === "roast" ? "roast" : "data",
    pk: pk.length === 2 && pk[0] !== pk[1] && pk.every(key => byId.has(key)) ? pk : presets[0],
    nodeId: byId.get(node)?.node ? node : null,
  };
}

export function encodeRoute({ view, entity, mode, pk, nodeId }, search = "") {
  const params = new URLSearchParams(search);
  if (view !== "tree") {
    for (const key of ["at", "autoplay", "play"]) params.delete(key);
  }
  params.set("view", view);
  params.set("mode", mode);
  params.set("entity", entity);
  params.set("pk", pk.join(","));
  if (nodeId) params.set("node", nodeId);
  else params.delete("node");
  return "?" + params;
}
