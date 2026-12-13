import { useState } from "react";
import Alibaba from "@lobehub/icons/es/Alibaba/components/Color.js";
import ByteDance from "@lobehub/icons/es/ByteDance/components/Color.js";
import Anthropic from "@lobehub/icons/es/Anthropic/components/Mono.js";
import { BrandMark, hasBrandMark } from "../brandAssets.jsx";
import { SOURCE_TYPES, scoreLabel } from "./aifindData.js";

const marks = { happywan: Alibaba, "bytedance-seed": ByteDance, anthropic: Anthropic };
export function Logo({ entity }) {
  const Icon = marks[entity.id];
  const node = entity.node || { title: entity.name };
  if (!Icon && hasBrandMark(node)) return <BrandMark node={node} />;
  return <span className="brand-mark" aria-hidden="true">{Icon ? <Icon size="100%" /> : entity.name.slice(0, 2)}</span>;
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
