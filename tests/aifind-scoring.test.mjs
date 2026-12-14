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
  assert.deepEqual(flagships.map(e => [e.id, e.baseScore, e.penalties, e.score]), [
    ["gemini-4", 89, [4.3], 84.7],
    ["xiaomi-mimo", 90, [3.6, 2.2], 84.2],
    ["gpt-6-3-astra", 92.5, [1.5], 91],
    ["minimax-m4", 91, [6.4], 84.6],
    ["kimi-3-1-pro", 87.5, [8.4], 79.1],
    ["happywan", 84, [2.8], 81.2],
    ["deepseek-v4", 91.5, [2.2], 89.3],
    ["doubao-seed", 82, [], 82],
    ["qwen-open-ecosystem", 89.5, [2.8, 1.7], 85],
    ["xai-grok-4-series", 86, [5.4, 3.8], 76.8],
    ["meta-llama-4-maverick", 79, [11.5, 6], 61.5],
    ["zhipu-glm-5", 88.5, [2.2, 1.5], 84.8],
    ["codex-cli", 92.5, [2.4], 90.1],
    ["google-antigravity", 89, [4.5], 84.5],
    ["deepseek-harness", 91.5, [2], 89.5],
    ["cognition-devin", 81, [9.5], 71.5],
    ["claude-code-harness", 95, [6.5, 4, 3], 81.5],
    ["opencode-byok-wave", 91, [4.8, 2], 84.2],
    ["cursor-ultra", 92, [5.2, 4.8, 3.6], 78.4],
    ["trae-ide", 82, [8.5, 4], 69.5],
    ["windsurf-ide", 81, [6, 3.5], 71.5],
    ["mcp-protocol-ecosystem", 91, [7.4, 4], 79.6],
    ["perplexity-stealth-crawl", 82, [10.2, 7], 64.8],
    ["browser-use-agent", 85, [6.3, 3.5], 75.2],
  ]);
  for (const e of flagships) {
    assert.equal(computeDeterministicScore({ ...e, roast: "", score: -1 }), e.score);
    assert.ok(e.sources.every(s => new URL(s.url).protocol === "https:"));
    assert.ok(e.events.every(event => new URL(event[3].url).protocol === "https:"));
  }
});

test("316 unique identities retain every node, verdict, rebuttal and research link", () => {
  assert.equal(entities.length, 316);
  assert.equal(byId.size, 316);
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
  assert.deepEqual(presets, [
    ["claude-code-harness", "codex-cli"],
    ["deepseek-v4", "qwen-open-ecosystem"],
    ["cursor-ultra", "opencode-byok-wave"],
    ["kimi-3-1-pro", "minimax-m4"],
  ]);
  for (const [i, terms] of [["Claude Code", "Codex"], ["DeepSeek", "Qwen"], ["Cursor", "OpenCode"], ["Kimi", "MiniMax"]].entries()) {
    assert.deepEqual(terms.map(term => searchEntities(entities, term)[0].id), presets[i]);
  }
  const pairs = presets.map(ids => buildDuelPair(...ids.map(id => byId.get(id))));
  assert.deepEqual(pairs.map(p => p.delta), [8.6, 4.3, 5.8, 5.5]);
  assert.deepEqual(pairs.map(p => p.winner.id), ["codex-cli", "deepseek-v4", "opencode-byok-wave", "minimax-m4"]);
  for (const { a, b, rows, data } of pairs) {
    assert.deepEqual(rows.map(row => row.slice(1, 3)), [
      [a.score, b.score], [a.baseScore, b.baseScore], [totalPenalty(a), totalPenalty(b)], [a.sources.length, b.sources.length],
    ]);
    assert.ok(data.includes(a.short) && data.includes(b.short));
  }
});

test("legacy dossier and duel links resolve both sides before validation", () => {
  for (const [old, current] of [
    ["anthropic", "claude-code-harness"], ["chatgpt-6-astra", "gpt-6-3-astra"],
    ["openai-codex-astra", "gpt-6-3-astra"], ["google-gemini-antigravity", "gemini-4"],
    ["deepseek-v4-harness", "deepseek-v4"], ["bytedance-trae-seed", "trae-ide"],
    ["cognition-devin-windsurf", "cognition-devin"],
    ["qwen-3-8-max", "qwen-open-ecosystem"], ["bytedance-seed", "doubao-seed"],
  ]) {
    const state = decodeRoute(`?view=dossier&entity=${old}&mode=roast&pk=node-001,${old}`, byId);
    assert.equal(state.entity, current);
    assert.deepEqual(state.pk, ["node-001", current]);
    assert.deepEqual(decodeRoute(encodeRoute(state), byId), state);
    assert.deepEqual(decodeRoute(`?pk=${old},${current}`, byId).pk, presets[0]);
  }
  assert.deepEqual(decodeRoute("?view=pk&pk=bytedance-seed,qwen-3-8-max", byId).pk, ["doubao-seed", "qwen-open-ecosystem"]);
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
