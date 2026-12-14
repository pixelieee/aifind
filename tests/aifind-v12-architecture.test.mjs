import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import nodes from "../src/nodes.json" with { type: "json" };
import { verdicts, verdictTiers } from "../src/verdicts.js";
import {
  ENTITY_TYPES, SOURCE_TYPES, SELF_TESTS, validateSelfTest, flagships,
  buildAllAifindEntities, buildTierRankingEntries, inferVerdictTrack, inferSourceType, matchesSourceType,
} from "../src/aifind/aifindData.js";

const entities = buildAllAifindEntities(nodes, verdicts);
const catalog = new Map(flagships.map(entity => [entity.id, entity]));
const tracks = Object.keys(ENTITY_TYPES);

test("the v1.1 entry point is a barrel and loads without newer platform helpers", () => {
  const entry = new URL("../src/aifind/aifindData.js", import.meta.url);
  assert.equal(readFileSync(entry, "utf8").trim(), 'export * from "./data/index.js";');
  for (const name of ["models", "harnesses", "ides", "infra", "sources", "selfTests", "index"]) {
    assert.ok(readFileSync(new URL("./data/" + name + ".js", entry), "utf8").includes("export "));
  }
  const output = execFileSync(process.execPath, ["--input-type=module", "-e", `
    Object.groupBy = undefined;
    URL.canParse = undefined;
    const { flagships } = await import(${JSON.stringify(entry.href)});
    console.log(flagships.length);
  `], { encoding: "utf8" });
  assert.equal(output.trim(), "24");
});

test("separated products have explicit tracks and reciprocal, distinct jumps", () => {
  assert.deepEqual(ENTITY_TYPES, { model: "底座模型", harness: "Harness & CLI", ide: "AI IDE", infra: "协议与生态" });
  assert.equal(catalog.size, 24);
  assert.deepEqual(tracks.map(type => flagships.filter(e => e.entityType === type).length), [12, 6, 3, 3]);
  for (const e of flagships) {
    assert.ok(tracks.includes(e.entityType), e.id);
    assert.doesNotMatch(e.name, /&|Codex.*Astra|Gemini.*Antigravity|V4.*Harness|Trae.*Seed|Devin.*Windsurf/i);
    assert.ok(Array.isArray(e.relatedEntities) && e.relatedEntities.length, e.id);
    assert.equal(new Set(e.relatedEntities).size, e.relatedEntities.length);
    for (const id of e.relatedEntities) {
      assert.notEqual(id, e.id);
      assert.ok(catalog.get(id)?.relatedEntities.includes(e.id), e.id + " ↔ " + id);
    }
  }
  for (const [id, type, links] of [
    ["gpt-6-3-astra", "model", ["codex-cli", "cursor-ultra"]],
    ["gemini-4", "model", ["google-antigravity"]],
    ["deepseek-v4", "model", ["deepseek-harness", "opencode-byok-wave"]],
    ["doubao-seed", "model", ["trae-ide"]],
    ["cognition-devin", "harness", ["windsurf-ide"]],
  ]) {
    assert.equal(catalog.get(id).entityType, type);
    assert.deepEqual(catalog.get(id).relatedEntities, links);
    assert.deepEqual(catalog.get(links[0]).relatedEntities, [id]);
    assert.equal(catalog.get(links[0]).entityType, /-ide$/.test(links[0]) ? "ide" : "harness");
  }
});

test("nine canonical source filters accept legacy queries and source records", () => {
  assert.deepEqual(Object.keys(SOURCE_TYPES), ["official", "openrouter", "huggingface", "x_pulse", "github",
    "benchmark", "hn_reddit", "commentary", "self_test"]);
  for (const [old, type] of Object.entries({ hn: "hn_reddit", lab: "self_test", community: "commentary" })) {
    assert.equal(inferSourceType({ sourceType: old }), type);
    const visible = entities.filter(e => matchesSourceType(e, type));
    assert.ok(visible.length);
    assert.deepEqual(entities.filter(e => matchesSourceType(e, old)), visible);
    assert.equal(matchesSourceType({ sources: [{ sourceType: old }] }, type), true);
  }
  for (const host of ["google", "ai.google.com", "anthropic.com", "deepseek.com", "kimi.ai", "kimi.com",
    "cursor.com", "z.ai", "x.ai", "minimax.io", "mimo.xiaomi.com", "wan.video", "qwen.ai", "qwenlm.github.io",
    "fb.com", "typesafe.ai", "manus.im", "wabi.ai", "blog.example.org", "changelog.example.org", "news.example.org"]) {
    assert.equal(inferSourceType("https://" + host), "official", host);
  }
  for (const url of ["bad url", "https://notx.com/", "https://example.org/?u=https://github.com/", "https://openrouter.ai.example.org"]) {
    assert.equal(inferSourceType(url), "commentary");
  }
});

test("self-test validation requires a dated, reproducible measurement with two to four metrics", () => {
  const card = SELF_TESTS["codex-cli"];
  for (const field of ["testName", "sampleAndEnv", "date", "reproNote"]) {
    assert.equal(validateSelfTest({ ...card, [field]: "  " }), false);
  }
  for (const date of ["2026-12", "2026-02-29", "12/13/2026"]) assert.equal(validateSelfTest({ ...card, date }), false);
  for (const metrics of [null, {}, [], [card.metrics[0]], Array(5).fill(card.metrics[0]), Array(2),
    [null, card.metrics[0]], [{ label: " ", value: "42" }, card.metrics[0]],
    [{ label: "耗时", value: "" }, card.metrics[0]]]) {
    assert.equal(validateSelfTest({ ...card, metrics }), false);
  }
  assert.equal(validateSelfTest(null), false);
  assert.equal(validateSelfTest({ ...card, metrics: [card.metrics[0], { label: "断连", value: 0 }] }), true);
});

test("only five quantified records can carry a self-test badge, source or event", () => {
  const ids = ["gpt-6-3-astra", "codex-cli", "cursor-ultra", "xai-grok-4-series", "mcp-protocol-ecosystem"];
  assert.deepEqual(Object.keys(SELF_TESTS).sort(), ids.sort());
  for (const e of entities) {
    const valid = validateSelfTest(e.selfTest);
    assert.equal(valid, ids.includes(e.id), e.id);
    assert.equal(e.sourceTypes.includes("self_test"), valid, e.id);
    const types = [e.sourceType, ...e.sources.map(s => s.sourceType),
      ...e.events.flatMap(record => [record[3].sourceType, record[4]?.sourceType])];
    assert.equal(types.includes("self_test"), valid, e.id);
  }
});

test("invalidating a measurement strips its source and linked event during hydration", async () => {
  const id = "cursor-ultra";
  const original = SELF_TESTS[id];
  try {
    SELF_TESTS[id] = { ...original, metrics: [] };
    const fresh = await import("../src/aifind/data/index.js?missing-evidence");
    const entity = fresh.flagships.find(e => e.id === id);
    assert.equal(entity.selfTest, null);
    assert.ok(!matchesSourceType(entity, "self_test"));
    assert.ok(!entity.events.some(record => record[3].sourceType === "self_test" || record[4].sourceType === "self_test"));
  } finally {
    SELF_TESTS[id] = original;
  }
});

test("the board unifies product reviews, preserves historical verdicts and partitions every row once", () => {
  const all = buildTierRankingEntries(entities, "all");
  assert.equal(new Set(all.map(entry => entry.id)).size, 98);
  assert.equal(all.length, flagships.length + verdicts.length - 7);
  for (const flagship of flagships) assert.ok(all.some(entry => entry.entity === flagship));
  for (const v of verdicts) {
    const row = all.find(entry => entry.nodeId === v.nodeId);
    assert.equal(row.review, v.review);
    assert.equal(row.tier, v.tier);
  }
  for (const [id, track] of [["node-001", "ide"], ["node-062", "harness"], ["node-201", "model"], ["node-164", "infra"]]) {
    assert.equal(inferVerdictTrack(nodes.find(n => n.id === id)), track);
    assert.equal(all.find(row => row.nodeId === id).track, track);
  }
  const filtered = tracks.flatMap(track => {
    const rows = buildTierRankingEntries(entities, track);
    assert.ok(rows.some(row => row.entity.node) && rows.some(row => !row.entity.node), track);
    assert.ok(rows.every(row => row.track === track && row.entity.entityType === track));
    return rows;
  });
  assert.deepEqual(filtered.map(row => row.id).sort(), all.map(row => row.id).sort());
  assert.ok(all.every(row => verdictTiers.some(tier => tier.id === row.tier)));
});
