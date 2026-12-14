import { presets } from "./aifindData.js";

export const views = { aifind: "发现广场", timeline: "时间线", dossier: "实体档案", pk: "PK 对线", verdict: "从夯到拉", index: "全量图鉴" };

const legacyIds = new Map([
  ["anthropic", "claude-code-harness"],
  ["chatgpt-6-astra", "gpt-6-3-astra"],
  ["openai-codex-astra", "gpt-6-3-astra"],
  ["google-gemini-antigravity", "gemini-4"],
  ["deepseek-v4-harness", "deepseek-v4"],
  ["bytedance-trae-seed", "trae-ide"],
  ["cognition-devin-windsurf", "cognition-devin"],
  ["qwen-3-8-max", "qwen-open-ecosystem"],
  ["bytedance-seed", "doubao-seed"],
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
  params.set("view", view);
  params.set("mode", mode);
  params.set("entity", entity);
  params.set("pk", pk.join(","));
  if (nodeId) params.set("node", nodeId);
  else params.delete("node");
  return "?" + params;
}
