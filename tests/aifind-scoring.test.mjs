import test from "node:test";
import assert from "node:assert/strict";
import nodes from "../src/nodes.json" with { type: "json" };
import { verdicts } from "../src/verdicts.js";
import { getNodeResearch } from "../src/nodeSources.js";
import { readFileSync } from "node:fs";
import { buildAllAifindEntities, buildDuelPair, computeDeterministicScore, flagships, presets, searchEntities, totalPenalty } from "../src/aifind/aifindData.js";
import { decodeRoute, encodeRoute } from "../src/aifind/urlState.js";

const entities = buildAllAifindEntities(nodes, verdicts);
const byId = new Map(entities.map(e => [e.id, e]));

test("deduct once then round to tenths and clamp", () => {
  for (const [baseScore, penalties, expected] of [
    [91, [1.1, 2.2, 3.1], 84.6], [99.96, [], 100], [80.04, [.06, .06], 79.9],
    [75.07, [0.12], 75.0],
    [5, [4, 6], 0], [110, [4], 100], [108, [11], 97], [0, [], 0],
  ]) assert.equal(computeDeterministicScore({ baseScore, penalties }), expected);
  assert.equal(totalPenalty({ penalties: [1.1, 2.2, 3.1] }), 6.4);
});

test("every flagship score is reproducible regardless of commentary", () => {
  assert.equal(flagships.length, 47);
  for (const [id, expected] of [
    ["claude-5-6", 85.5], ["commontraces", 79.5],
    ["deepseek-v4-1-flash-1214", 88.5], ["gpt-6-3-astra", 89.4], ["gemini-4", 88], ["mimo-v2-6", 84.2], ["deepseek-v4", 88],
    ["codex-cli", 89.3], ["claude-code", 81.5], ["cursor", 78.4], ["mcp", 79.6],
  ]) {
    assert.equal(byId.get(id)?.score, expected, id);
  }
  for (const e of flagships) {
    assert.equal(computeDeterministicScore({ ...e, roast: "", score: -1 }), e.score);
    assert.ok(e.sources.every(s => new URL(s.url).protocol === "https:"));
    assert.ok(e.events.every(event => new URL(event[3].url).protocol === "https:"));
  }
});

test("339 unique identities retain every node, verdict, rebuttal and research link", () => {
  assert.equal(entities.length, 339);
  assert.equal(byId.size, 339);
  assert.equal(entities.filter(e => e.verdict).length, 81);
  for (const node of nodes) {
    const e = byId.get(node.id);
    assert.equal(e.node, node);
    assert.equal(e.score, null);
    assert.ok(e.sources.some(s => s.url === getNodeResearch(node).url));
    assert.ok(searchEntities(entities, node.title).includes(e));
  }
  for (const v of verdicts) {
    const e = byId.get(v.nodeId);
    assert.equal(e.verdict, v);
    assert.ok(e.sources.some(s => s.url === v.source.url));
    assert.equal(e.roast, v.review);
    assert.equal(e.events.length, 2, `${v.nodeId} separates publish event and verdict audit event`);
    assert.equal(e.events[0][0], getNodeResearch(e.node).date);
    assert.equal(e.events[0][1], "首发来源");
    assert.doesNotMatch(e.events[0][2], /停止新安装|2025-05-30/);
    assert.equal(e.events[1][0], "2026-11-08");
  }
  const swarm = byId.get("node-050");
  assert.ok(swarm.sources.some(s => s.url.includes("kimi-k2-5")), "preserves supplemental research.references");
  assert.equal(searchEntities(entities, "DeepSeek 1214")[0]?.id, "deepseek-v4-1-flash-1214");
  assert.equal(searchEntities(entities, "DS 1214")[0]?.id, "deepseek-v4-1-flash-1214");
  for (const query of ["Opus 5.6", "Sonnet 5.6", "Claude 5.6"]) {
    assert.equal(searchEntities(entities, query)[0]?.id, "claude-5-6");
  }
  assert.equal(searchEntities(entities, "commontraces.org")[0]?.id, "commontraces");
  const appSrc = readFileSync(new URL("../src/App.jsx", import.meta.url), "utf8");
  assert.match(appSrc, /mobileTabs = \[[^\n]*"timeline"[^\n]*"verdict"/, "mobile bottom tabs keep timeline and verdict board reachable");
  assert.match(appSrc, /new URL\(nextUrl, window\.location\.href\)\.href !== window\.location\.href/, "navigate deduplicates identical URLs");
});

test("duels reverse the measured columns, preserve gaps and leave unavailable comparisons unscored", () => {
  for (const ids of [...presets, ["node-001", "node-292"], ["minimax-m4", "node-002"]]) {
    const [a, b] = ids.map(id => byId.get(id));
    const pair = buildDuelPair(a, b);
    const reverse = buildDuelPair(b, a);
    assert.equal(pair.rows.length, 4);
    assert.deepEqual(pair.rows.map(([label, x, y, max]) => [label, y, x, max]), reverse.rows);
    assert.equal(pair.delta, reverse.delta);
    if (b.node) assert.equal(pair.delta, null);
  }
  assert.equal(presets.length, 11);
  for (const [aId, bId] of presets) {
    assert.equal(byId.get(aId).entityType, byId.get(bId).entityType, `${aId} vs ${bId} share track`);
  }
  const pairs = presets.map(ids => buildDuelPair(...ids.map(id => byId.get(id))));
  assert.deepEqual(pairs.map(p => p.delta), [3, 3.9, 5.5, 1.4, 2.9, 2.3, 2.8, 7.8, 1.3, 4.1, 7.9]);
  assert.deepEqual(pairs.map(p => p.winner.id), [
    "deepseek-v4-1-flash-1214",
    "deepseek-v4-1-flash-1214", "deepseek-v4-1-flash-1214", "gpt-6-3-astra", "gpt-6-3-astra", "deepseek-v4", "glm-5",
    "codex-cli", "pi-agent", "zed-ai", "openrouter",
  ]);
  for (const { a, b, rows, data } of pairs) {
    assert.deepEqual(rows.map(row => row.slice(1, 3)), [
      [a.score, b.score], [a.baseScore, b.baseScore], [totalPenalty(a), totalPenalty(b)], [a.sources.length, b.sources.length],
    ]);
    assert.ok(data.includes(a.short) && data.includes(b.short));
  }
});

test("legacy dossier and duel links resolve both sides before validation", () => {
  for (const [old, current] of [
    ["anthropic", "claude-code"], ["claude-code-harness", "claude-code"],
    ["chatgpt-6-astra", "gpt-6-3-astra"], ["openai-codex-astra", "gpt-6-3-astra"],
    ["google-gemini-antigravity", "gemini-4"], ["google-antigravity", "antigravity"],
    ["deepseek-v4-harness", "deepseek-v4"], ["bytedance-trae-seed", "trae"],
    ["cognition-devin-windsurf", "devin"], ["qwen-3-8-max", "qwen-3"],
    ["xiaomi-mimo", "mimo-v2-6"], ["cursor-ultra", "cursor"], ["happywan", "wan-video"],
  ]) {
    const state = decodeRoute(`?view=dossier&entity=${old}&mode=roast&pk=node-001,${old}`, byId);
    assert.equal(state.entity, current);
    assert.deepEqual(state.pk, ["node-001", current]);
    assert.deepEqual(decodeRoute(encodeRoute(state), byId), state);
    assert.deepEqual(decodeRoute(`?pk=${old},${current}`, byId).pk, presets[0]);
  }
  assert.deepEqual(decodeRoute("?view=pk&pk=bytedance-trae-seed,qwen-3-8-max", byId).pk, ["trae", "qwen-3"]);
});

test("URLs round trip arbitrary ID pairs without losing other query parameters", () => {
  const state = { view: "pk", entity: "node-292", mode: "roast", pk: ["node-292", "minimax-m4"], nodeId: null };
  const search = encodeRoute(state, "?utm=atlas&node=node-001");
  assert.equal(new URLSearchParams(search).get("utm"), "atlas");
  assert.deepEqual(decodeRoute(search, byId), state);
  for (const pk of ["x,y", "node-001,node-001", "node-001"]) {
    assert.deepEqual(decodeRoute("?pk=" + pk, byId).pk, presets[0]);
  }
});
