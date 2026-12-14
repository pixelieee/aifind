import { getPublishedDate } from "../../nodeSources.js";
import { TIER_RANKINGS } from "./tiers.js";

export function inferVerdictTrack(node) {
  if (node.entityType) return node.entityType;
  if (node.section === "models") return "model";
  if (node.section === "tech" || /\b(API|SDK|Plugins|Workflows|Platform)\b/i.test(node.title)) return "infra";
  if (/^(Cursor|Cursor Agent|GitHub Copilot( Agent Mode| Workspace)?|Amazon CodeWhisperer|Windsurf|Trae|Kiro|Continue)( IDE)?$/i.test(node.title)
    || /AI IDE|编辑器/.test(node.family)) return "ide";
  return "harness";
}

// Merge identical flagship products with their corresponding historical verdict nodes so there are no duplicate cards.
const dossierForNode = new Map([
  ["node-001", "github-copilot"], ["node-008", "cursor"], ["node-009", "aider"],
  ["node-012", "continue-ide"], ["node-017", "cline"], ["node-021", "devin"],
  ["node-024", "swe-agent"], ["node-029", "windsurf"], ["node-033", "trae"],
  ["node-038", "opencode"], ["node-040", "deepseek-harness"], ["node-052", "claude-code"],
  ["node-062", "codex-cli"], ["node-067", "kiro"], ["node-073", "antigravity"],
  ["node-078", "openhands"], ["node-090", "pi-agent"], ["node-164", "mcp"],
  ["node-207", "vercel-v0"], ["node-282", "hermes-agent"],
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

const curatedRankingById = new Map(TIER_RANKINGS.map(item => [item.entityId, item]));

export function buildTierRankingEntries(entities, track = "all") {
  const byId = new Map(entities.map(entity => [entity.id, entity]));
  const entries = new Map();
  for (const { id, node, verdict } of byId.values()) {
    if (!verdict) continue;
    const mappedId = dossierForNode.get(id);
    if (mappedId && byId.has(mappedId)) continue;
    const entity = byId.get(id);
    entries.set(entity.id, {
      ...verdict, id: entity.id, entity, track: entity.entityType, date: getPublishedDate(node),
    });
  }
  for (const entity of byId.values()) {
    if (entity.node || entity.score == null) continue;
    const curated = curatedRankingById.get(entity.id);
    entries.set(entity.id, {
      id: entity.id,
      entity,
      track: curated?.track ?? entity.entityType,
      tier: curated?.tier ?? entity.rankTier ?? scoreTier(entity.score),
      date: entity.events.map(([date]) => date).sort().at(-1) ?? "2026-12-14",
      review: curated?.oneLiner ?? entity.quip,
      opposition: curated?.opposition ?? "",
      evidence: curated?.evidence ?? entity.summary,
      source: curated?.source ?? entity.sources[0],
      communitySources: [],
      hasSelfTest: Boolean(entity.selfTest),
    });
  }
  return filterRankingTrack([...entries.values()], track);
}
