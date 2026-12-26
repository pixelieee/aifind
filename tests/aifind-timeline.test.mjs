import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import nodes from "../src/nodes.json" with { type: "json" };
import { verdicts } from "../src/verdicts.js";
import { getPublishedDate } from "../src/nodeSources.js";
import {
  flagships, SOURCE_TYPES, TIMELINE_CATEGORIES, TIMELINE_VENDORS, buildAllAifindEntities,
  buildTimelineEvents, filterTimelineEvents, inferSourceType, matchesSourceType,
} from "../src/aifind/aifindData.js";

const entities = buildAllAifindEntities(nodes, verdicts);
const events = buildTimelineEvents(entities);
const full = { milestonesOnly: false };

test("nine source badges distinguish publishers, public benchmarks, discussions and measurements", () => {
  assert.deepEqual(SOURCE_TYPES, {
    official: "官方实锤", openrouter: "OpenRouter", huggingface: "HuggingFace", x_pulse: "X 现场",
    github: "GitHub", benchmark: "公开榜", hn_reddit: "HN/Reddit", commentary: "社区锐评", self_test: "自家实测",
  });
  const examples = {
    official: ["openai.com/news", "github.blog", "arxiv.org/abs/123", "www.nature.com", "www.linuxfoundation.org", "docs.example.org"],
    github: ["github.com/org/repo", "github.com/org/repo/releases", "github.com/org/repo/issues/2", "github.com/org/repo/pull/3"],
    openrouter: ["openrouter.ai", "www.openrouter.ai/rankings"],
    huggingface: ["huggingface.co/Qwen"],
    x_pulse: ["x.com/reviewer/status/1", "twitter.com/user"],
    benchmark: ["www.vals.ai", "swe-bench.com", "livebench.ai", "www.swebench.com", "lmarena.ai", "artificialanalysis.ai", "osworld.github.io"],
    hn_reddit: ["news.ycombinator.com/item?id=1", "www.reddit.com/r/programming"],
    commentary: ["author.substack.com/p/foo", "github.com.example.org", "example.com/?url=github.com"],
  };
  for (const [type, paths] of Object.entries(examples)) {
    for (const path of paths) assert.equal(inferSourceType({ url: `https://${path}` }), type, path);
  }
  assert.equal(inferSourceType({ label: "实测账单与耗时复现" }), "commentary");
  assert.equal(inferSourceType({ label: "System Card" }), "official");
  assert.equal(inferSourceType({ label: "Research Lab Blog", url: "https://example.org/blog" }), "official");
  assert.equal(inferSourceType({ label: "MiuLifeBench", url: "https://github.com/js8544/miu-life-bench-lite" }), "benchmark");
  assert.equal(inferSourceType({ sourceType: "lab", url: "https://x.com/report" }), "self_test");
  for (const [sourceType, type] of Object.entries({ hn: "hn_reddit", lab: "self_test", community: "commentary" })) {
    assert.equal(inferSourceType({ sourceType, url: "https://github.com/org/repo" }), type);
  }
  for (const entity of entities) {
    assert.ok(Object.hasOwn(SOURCE_TYPES, entity.sourceType));
    assert.ok(entity.sources.every(source => Object.hasOwn(SOURCE_TYPES, source.sourceType)));
    assert.ok(entity.events.every(record => Object.hasOwn(SOURCE_TYPES, record[3].sourceType)));
  }
});

test("explicit entity and event types take priority without relabeling linked sources", () => {
  const entity = buildAllAifindEntities([{ ...nodes[0], sourceType: "lab" }], []).at(-1);
  assert.equal(entity.sourceType, "official");
  assert.equal(buildTimelineEvents([entity])[0].sourceType, "official");
  assert.equal(entity.sources[0].sourceType, "official");
  const discussion = buildAllAifindEntities([{ ...nodes[1], sourceType: "hn" }], []).at(-1);
  const mixed = buildTimelineEvents([entity, discussion]);
  for (const sample of [entity, discussion]) {
    assert.deepEqual(filterTimelineEvents(mixed, { ...full, sourceType: sample.sourceType }).map(event => event.entityId), [sample.id]);
  }
  const record = [...entity.events[0].slice(0, 4), { sourceType: "benchmark" }];
  assert.equal(buildTimelineEvents([{ ...entity, events: [record] }])[0].sourceType, "benchmark");
  const copilot = entities.find(item => item.id === nodes[0].id);
  assert.ok(matchesSourceType(copilot, "hn"));
  assert.ok(matchesSourceType(copilot, "official"));
  assert.ok(!matchesSourceType(copilot, "lab"));
});

test("the stream retains all flagship reports and exactly one launch per node, not editorial audit dates", () => {
  assert.equal(events.length, 402);
  assert.equal(new Set(events.map(event => event.id)).size, events.length);
  const reports = events.filter(event => !event.entity.node);
  assert.equal(reports.length, 110);
  assert.equal(new Set(reports.map(event => event.entityId)).size, 47);
  for (const e of flagships) {
    const own = reports.filter(event => event.entityId === e.id);
    assert.equal(own.length, e.events.length, e.id);
    for (const [date, label, text, source] of e.events) {
      const event = own.find(item => item.date === date && item.title.includes(label));
      assert.ok(event?.isMilestone, e.id);
      assert.equal(event.summaryData, text);
      assert.deepEqual(event.source, source);
      assert.equal(event.sourceType, source.sourceType);
    }
  }
  assert.equal(events.filter(event => event.date === "2026-11-08").length, 0);
  for (const event of events) {
    assert.equal(event.entityId, event.entity.id);
    assert.equal(event.year, event.date.slice(0, 4));
    assert.equal(event.ym, event.date === '2025–2026' ? '2025' : event.date.slice(0, 7));
    assert.ok(event.title && event.summaryData && event.summaryRoast && event.category && event.vendor);
    assert.ok(event.source.url && Object.hasOwn(SOURCE_TYPES, event.sourceType));
  }
  for (const node of nodes) {
    const launches = events.filter(event => event.entityId === node.id);
    assert.equal(launches.length, 1);
    assert.equal(launches[0].date, getPublishedDate(node));
    assert.equal(launches[0].isMilestone, ["hammer", "top"].includes(launches[0].entity.verdict?.tier));
  }
});

test("default key frames and full chronological order leave the original stream intact", () => {
  const dates = events.map(event => event.date);
  assert.deepEqual(dates, [...dates].sort().reverse());
  const all = filterTimelineEvents(events, full);
  assert.deepEqual(filterTimelineEvents(events, { ...full, newestFirst: false }), [...all].reverse());
  assert.deepEqual(events.map(event => event.date), dates);
  assert.equal(all.length, 402);
  for (const report of events.filter(event => event.launchId)) {
    const launch = events.find(event => event.entityId === report.launchId);
    assert.equal(launch.date, report.date);
    assert.ok(all.includes(report) && !all.includes(launch));
  }
  assert.ok(filterTimelineEvents(events, { ...full, sourceType: "official" }).some(e => e.entityId === "node-224"));
  const keyFrames = filterTimelineEvents(events);
  assert.equal(keyFrames.length, 142);
  assert.equal(keyFrames[0].date, "2026-12-25");
  assert.deepEqual(keyFrames.filter(e => e.date >= "2026-12-24").map(e => [e.date, e.entityId, e.category, e.isBoomerang]), [
    ["2026-12-25", "codex-cli", "boomerang", true],
    ["2026-12-24", "claude-5-6", "model", false],
    ["2026-12-24", "claude-5-6", "boomerang", true],
    ["2026-12-24", "deepseek-v4-1-flash-1214", "model", false],
    ["2026-12-24", "gpt-6-3-astra", "boomerang", true],
  ]);
  assert.ok(keyFrames.some(event => event.entityId === "deepseek-v4-1-flash-1214" && event.date === "2026-12-14"));
  assert.ok(keyFrames.some(event => event.entityId === "mimo-v2-6" && event.date === "2026-12-12"));
  assert.deepEqual(keyFrames, all.filter(event => event.isMilestone));
  assert.deepEqual(filterTimelineEvents(events, { ...full, category: "milestone" }), keyFrames);
});

test("categories, vendors, evidence and keywords compose against the event, not the whole dossier", () => {
  assert.deepEqual(Object.keys(TIMELINE_CATEGORIES), ["all", "milestone", "boomerang", "opensource", "model", "agent"]);
  for (const vendor of ["MiniMax", "Anthropic", "OpenAI", "Kimi", "DeepSeek", "Google", "Cursor", "GitHub", "阿里", "字节"]) {
    assert.ok(TIMELINE_VENDORS.includes(vendor));
    const selected = filterTimelineEvents(events, { ...full, vendor });
    assert.ok(selected.length && selected.every(event => event.vendor === vendor));
  }
  for (const category of ["agent", "model"]) {
    const selected = filterTimelineEvents(events, { ...full, category });
    assert.ok(selected.length && selected.every(event => event.category === category));
  }
  assert.deepEqual(filterTimelineEvents(events, { category: "boomerang" }), events.filter(event => event.isBoomerang));
  const filters = { vendor: "MiniMax", sourceType: "x_pulse", query: "开源" };
  assert.deepEqual(filterTimelineEvents(events, filters).map(event => event.date), ["2026-12-13"]);
  assert.deepEqual(filterTimelineEvents(events, { ...filters, sourceType: "huggingface" }), []);
  assert.ok(!filterTimelineEvents(events, { category: "opensource" }).some(event => event.entityId === "gpt-6-3-astra"));
  assert.equal(events.find(event => event.title === "OpenCode").sourceType, "github");
  assert.notEqual(events.find(event => event.title === "OpenCode").vendor, "GitHub");
  assert.notEqual(events.find(event => event.title === "ChatGPT").category, "agent");
  for (const sourceType of Object.keys(SOURCE_TYPES)) {
    const selected = filterTimelineEvents(events, { ...full, sourceType });
    assert.ok(selected.length && selected.every(event => event.sourceType === sourceType));
    for (const event of events.filter(e => e.sourceType === sourceType)) {
      assert.ok(selected.includes(event) || selected.some(report => report.launchId === event.entityId), event.id);
    }
  }
  const combined = filterTimelineEvents(events, { sourceTypes: ["github", "hn"] });
  assert.ok(combined.some(e => e.sourceType === "github") && combined.some(e => e.sourceType === "hn_reddit"));
  assert.ok(combined.every(e => ["github", "hn_reddit"].includes(e.sourceType)));
  assert.ok(filterTimelineEvents(events, { ...full, vendor: "Cognition", query: "Devin Desktop" }).length > 0);
  assert.ok(filterTimelineEvents(events, { ...full, vendor: "OpenCode", query: "OpenCode" }).length > 1);
  assert.ok(entities.find(e => e.id === "node-001").sourceTypes.length > 1);
});

test("mobile navigation has six direct tabs including timeline, tree and verdict", () => {
  const app = readFileSync(new URL("../src/App.jsx", import.meta.url), "utf8");
  const tabs = app.match(/const mobileTabs = (.*?);/s)[1];
  assert.deepEqual([...tabs.matchAll(/\["(\w+)", "([^"]+)"/g)].map(match => match.slice(1)), [
    ["aifind", "发现"], ["timeline", "时间线"], ["tree", "演进树"], ["pk", "PK"], ["verdict", "夯拉"], ["index", "图鉴"],
  ]);
  assert.match(app, /viewMode === "timeline" \? \(\s*<AifindTimelineView/);
});
