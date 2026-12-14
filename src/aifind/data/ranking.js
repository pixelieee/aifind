import { getPublishedDate } from "../../nodeSources.js";

export function inferVerdictTrack(node) {
  if (node.entityType) return node.entityType;
  if (node.section === "models") return "model";
  if (node.section === "tech" || /\b(API|SDK|Plugins|Workflows|Platform)\b/i.test(node.title)) return "infra";
  if (/^(Cursor|Cursor Agent|GitHub Copilot( Agent Mode| Workspace)?|Amazon CodeWhisperer|Windsurf|Trae)( IDE)?$/i.test(node.title)
    || /AI IDE|编辑器/.test(node.family)) return "ide";
  return "harness";
}

// Only merge the product itself. Versioned releases and historical models keep their own reviews.
const dossierForNode = new Map([
  ["node-008", "cursor-ultra"], ["node-021", "cognition-devin"],
  ["node-038", "opencode-byok-wave"], ["node-040", "deepseek-harness"],
  ["node-052", "claude-code-harness"], ["node-062", "codex-cli"],
  ["node-164", "mcp-protocol-ecosystem"],
]);

function scoreTier(score) {
  if (score >= 90) return "hammer";
  if (score >= 85) return "top";
  if (score >= 75) return "solid";
  if (score >= 65) return "watch";
  return "drag";
}

export function filterRankingTrack(entries, track) {
  return track === "all" ? entries : entries.filter(entry => entry.track === track);
}

export function buildTierRankingEntries(entities, track = "all") {
  const byId = new Map(entities.map(entity => [entity.id, entity]));
  const entries = new Map();
  for (const entity of byId.values()) {
    if (entity.node || entity.score == null) continue;
    entries.set(entity.id, {
      id: entity.id, entity, track: entity.entityType, tier: scoreTier(entity.score),
      date: entity.events.map(([date]) => date).sort().at(-1),
      review: entity.quip, evidence: entity.summary, source: entity.sources[0], communitySources: [],
    });
  }
  for (const { id, node, verdict } of byId.values()) {
    if (!verdict) continue;
    const entity = byId.get(dossierForNode.get(id)) ?? byId.get(id);
    entries.set(entity.id, {
      ...verdict, id: entity.id, entity, track: entity.entityType, date: getPublishedDate(node),
    });
  }
  return filterRankingTrack([...entries.values()], track);
}
