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
  assert.deepEqual(flagships.map(e => [e.id, e.baseScore, e.penalties[0], e.score]), [
    ["minimax-m4", 91, 6.4, 84.6], ["anthropic", 91, 14.8, 76.2],
    ["chatgpt-6-astra", 90, 3.6, 86.4], ["kimi-3-1-pro", 87.5, 8.4, 79.1],
    ["happywan", 84, 2.8, 81.2], ["bytedance-seed", 79, 10.5, 68.5],
    ["qwen-3-8-max", 83, 2.2, 80.8],
  ]);
  for (const e of flagships) {
    assert.equal(computeDeterministicScore({ ...e, roast: "", score: -1 }), e.score);
    assert.ok(e.sources.every(s => new URL(s.url).protocol === "https:"));
    assert.ok(e.events.every(event => new URL(event[3].url).protocol === "https:"));
  }
});

test("299 unique identities retain every node, verdict, rebuttal and research link", () => {
  assert.equal(entities.length, 299);
  assert.equal(byId.size, 299);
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
  const pair = buildDuelPair(...["Kimi", "Astra"].map(s => searchEntities(entities, s)[0]));
  assert.equal(pair.delta, 7.3);
  assert.equal(pair.winner.id, "chatgpt-6-astra");
  assert.deepEqual(pair.rows.map(row => row.slice(1, 3)), [[72,88],[68,80],[64,90],[85,78]]);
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
