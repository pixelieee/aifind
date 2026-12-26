import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import nodes from "../src/nodes.json" with { type: "json" };
import { verdicts, verdictTiers } from "../src/verdicts.js";
import {
  ENTITY_TYPES, SOURCE_TYPES, SELF_TESTS, validateSelfTest, validateSelfTests, flagships,
  buildAllAifindEntities, buildTierRankingEntries, inferVerdictTrack, inferSourceType, matchesSourceType,
} from "../src/aifind/aifindData.js";

const entities = buildAllAifindEntities(nodes, verdicts);
const catalog = new Map(flagships.map(entity => [entity.id, entity]));
const tracks = Object.keys(ENTITY_TYPES);

test("the v1.1 entry point is a barrel and loads without newer platform helpers", () => {
  const entry = new URL("../src/aifind/aifindData.js", import.meta.url);
  assert.equal(readFileSync(entry, "utf8").trim(), 'export * from "./data/index.js";');
  for (const name of ["models", "harnesses", "ides", "infra", "sources", "selfTests", "tiers", "ranking", "index"]) {
    assert.ok(readFileSync(new URL("./data/" + name + ".js", entry), "utf8").includes("export "), name);
  }
  const output = execFileSync(process.execPath, ["--input-type=module", "-e", `
    Object.groupBy = undefined;
    URL.canParse = undefined;
    const { flagships } = await import(${JSON.stringify(entry.href)});
    console.log(flagships.length);
  `], { encoding: "utf8" });
  assert.equal(output.trim(), "47");
});

test("47 separated products have explicit tracks and reciprocal, distinct jumps", () => {
  assert.deepEqual(ENTITY_TYPES, { model: "底座模型", harness: "Harness & CLI", ide: "AI IDE", infra: "协议与生态" });
  assert.equal(catalog.size, 47);
  assert.deepEqual(tracks.map(type => flagships.filter(e => e.entityType === type).length), [18, 14, 7, 8]);
  for (const e of flagships) {
    assert.ok(tracks.includes(e.entityType), e.id);
    assert.doesNotMatch(e.name, /Codex.*Astra|Gemini.*Antigravity|V4.*Harness|Trae.*Seed|Devin.*Windsurf|Cursor.*Composer|Claude.*Code.*Opus/i, e.id);
    assert.ok(Array.isArray(e.relatedEntities) && e.relatedEntities.length, e.id);
    assert.equal(new Set(e.relatedEntities).size, e.relatedEntities.length, e.id);
    for (const id of e.relatedEntities) {
      assert.notEqual(id, e.id);
      assert.ok(catalog.get(id)?.relatedEntities.includes(e.id), e.id + " ↔ " + id);
    }
  }
  assert.deepEqual(catalog.get("claude-5-6").relatedEntities, [
    "claude-fable-opus", "claude-code", "openrouter", "cursor", "commontraces",
  ]);
  assert.deepEqual(catalog.get("commontraces").relatedEntities, ["claude-5-6", "huggingface", "claude-code"]);
  assert.equal(catalog.get("gpt-6-3-astra").entityType, "model");
  assert.equal(catalog.get("codex-cli").entityType, "harness");
  assert.ok(catalog.get("gpt-6-3-astra").relatedEntities.includes("codex-cli"));
  assert.ok(catalog.get("codex-cli").relatedEntities.includes("gpt-6-3-astra"));
  assert.equal(catalog.get("gemini-4").entityType, "model");
  assert.equal(catalog.get("antigravity").entityType, "harness");
  assert.ok(catalog.get("gemini-4").relatedEntities.includes("antigravity"));
  assert.ok(catalog.get("antigravity").relatedEntities.includes("gemini-4"));
  assert.equal(catalog.get("deepseek-v4-1-flash-1214").entityType, "model");
  assert.ok(catalog.get("deepseek-v4-1-flash-1214").relatedEntities.includes("deepseek-v4"));
  assert.ok(catalog.get("deepseek-v4-1-flash-1214").relatedEntities.includes("deepseek-harness"));
  assert.ok(catalog.get("deepseek-v4").relatedEntities.includes("deepseek-v4-1-flash-1214"));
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
  const card = SELF_TESTS["codex-cli"][0];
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

test("only the 11 quantified records can carry a self-test badge, source or event", () => {
  const ids = [
    "antigravity", "codex-cli", "cursor", "deepseek-v4", "gemini-4",
    "gpt-6-2", "gpt-6-3-astra", "grok-4", "mcp", "pi-agent", "pure-agent",
  ];
  assert.deepEqual(Object.keys(SELF_TESTS).sort(), ids);
  for (const e of entities) {
    const valid = validateSelfTests(e.selfTests).length > 0;
    assert.equal(valid, ids.includes(e.id), e.id);
    assert.equal(e.sourceTypes.includes("self_test"), valid, e.id);
    const types = [e.sourceType, ...e.sources.map(s => s.sourceType),
      ...e.events.flatMap(record => [record[3].sourceType, record[4]?.sourceType])];
    assert.equal(types.includes("self_test"), valid, e.id);
  }
});

test("invalidating a measurement strips its source and linked event during hydration", async () => {
  const id = "cursor";
  const original = SELF_TESTS[id];
  try {
    SELF_TESTS[id] = [{ ...original[0], metrics: [] }];
    const fresh = await import("../src/aifind/data/index.js?missing-evidence");
    const entity = fresh.flagships.find(e => e.id === id);
    assert.equal(entity.selfTest, null);
    assert.equal(entity.selfTests.length, 0);
    assert.ok(!matchesSourceType(entity, "self_test"));
    assert.ok(!entity.events.some(record => record[3].sourceType === "self_test" || record[4].sourceType === "self_test"));
  } finally {
    SELF_TESTS[id] = original;
  }
});

test("the board unifies 47 curated flagships with historical verdicts and partitions every row once", () => {
  const all = buildTierRankingEntries(entities, "all");
  assert.equal(new Set(all.map(entry => entry.id)).size, all.length);
  assert.ok(all.length >= 100);
  for (const [id, track, tier] of [["claude-5-6", "model", "hammer"], ["commontraces", "infra", "top"]]) {
    const row = all.find(entry => entry.id === id);
    assert.deepEqual([row.track, row.tier, row.hasSelfTest], [track, tier, false]);
  }
  for (const flagship of flagships) assert.ok(all.some(entry => entry.entity === flagship), flagship.id);
  for (const [id, track] of [["node-001", "ide"], ["node-062", "harness"], ["node-201", "model"], ["node-164", "infra"]]) {
    assert.equal(inferVerdictTrack(nodes.find(n => n.id === id)), track);
  }
  const filtered = tracks.flatMap(track => {
    const rows = buildTierRankingEntries(entities, track);
    assert.ok(rows.some(row => row.entity.node) && rows.some(row => !row.entity.node), track);
    assert.ok(rows.every(row => row.track === track && row.entity.entityType === track));
    return rows;
  });
  assert.deepEqual(filtered.map(row => row.id).sort(), all.map(row => row.id).sort());
  assert.ok(all.every(row => verdictTiers.some(tier => tier.id === row.tier)));
  const app = readFileSync(new URL("../src/App.jsx", import.meta.url), "utf8");
  assert.match(app, /a === "minimax-m4" \? "gpt-6-3-astra" : "minimax-m4"/);
});
