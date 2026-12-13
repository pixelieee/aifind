import { useState } from "react";
import Alibaba from "@lobehub/icons/es/Alibaba/components/Color.js";
import ByteDance from "@lobehub/icons/es/ByteDance/components/Color.js";
import Meta from "@lobehub/icons/es/Meta/components/Color.js";
import Grok from "@lobehub/icons/es/Grok/components/Mono.js";
import Devin from "@lobehub/icons/es/Devin/components/Color.js";
import MCP from "@lobehub/icons/es/MCP/components/Mono.js";
import Perplexity from "@lobehub/icons/es/Perplexity/components/Mono.js";
import XiaomiMiMo from "@lobehub/icons/es/XiaomiMiMo/components/Mono.js";
import { BrandMark, hasBrandMark } from "../brandAssets.jsx";
import { SOURCE_TYPES, scoreLabel } from "./aifindData.js";

const marks = {
  happywan: Alibaba, "bytedance-trae-seed": ByteDance, "meta-llama-4-maverick": Meta,
  "xai-grok-4-series": Grok, "cognition-devin-windsurf": Devin,
  "mcp-protocol-ecosystem": MCP, "perplexity-stealth-crawl": Perplexity,
  "xiaomi-mimo": XiaomiMiMo,
};
export function Logo({ entity }) {
  const Icon = marks[entity.id];
  const node = entity.node || { title: entity.name };
  if (!Icon && hasBrandMark(node)) return <BrandMark node={node} />;
  if (Icon) return <span className="brand-mark" aria-hidden="true"><Icon size="100%" /></span>;
  return <span className="brand-mark af-initial" aria-hidden="true">{entity.name[0].toUpperCase()}</span>;
}

export function Picker({ entities, label, value, exclude, onPick }) {
  return <select aria-label={label} value={value} onChange={e => onPick(e.target.value)}>
    {["实测档案", "从夯到拉", "图鉴节点"].map((group, i) => <optgroup key={group} label={group}>
      {entities.filter(e => (e.node ? e.verdict ? 1 : 2 : 0) === i).map(e =>
        <option key={e.id} value={e.id} disabled={e.id === exclude}>{e.name} · {scoreLabel(e)}{e.node && " · " + e.node.date}</option>)}
    </optgroup>)}
  </select>;
}

export function SourceBadge({ type }) {
  return <span className="af-source-badge" data-source={type}>{SOURCE_TYPES[type]}</span>;
}

export function SourceChips({ selected, onChange, types = Object.keys(SOURCE_TYPES) }) {
  const toggle = type => onChange(selected.includes(type) ? selected.filter(t => t !== type) : [...selected, type]);
  return <div className="af-chips" role="group" aria-label="信源筛选，可多选，匹配任一">
    <button aria-pressed={!selected.length} onClick={() => onChange([])}>全部信源</button>
    {types.map(type => <button key={type} aria-pressed={selected.includes(type)} onClick={() => toggle(type)}>
      {SOURCE_TYPES[type]}
    </button>)}
  </div>;
}

export function SourceFilter({ value, onChange }) {
  return <select className="af-source-filter" aria-label="按信源筛选" value={value} onChange={event => onChange(event.target.value)}>
    <option value="all">全部信源</option>
    {Object.entries(SOURCE_TYPES).map(([type, label]) => <option key={type} value={type}>{label}</option>)}
  </select>;
}

export function Source({ source }) {
  return <a href={source.url} target="_blank" rel="noreferrer">{source.label} ↗</a>;
}

export function useLocalVote(key, initial) {
  const [value, set] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? initial; }
    catch (error) { console.warn(key, error); return initial; }
  });
  const [error, setError] = useState(false);
  return [value, next => {
    set(next);
    try { localStorage.setItem(key, JSON.stringify(next)); }
    catch (reason) { console.warn(key, reason); setError(true); }
  }, error ? "存储不可用，本次选择仅在当前页面有效" : "仅本机统计"];
}
