import { useState } from "react";
import { Browser, Code, Database, Scales, Sparkle } from "@phosphor-icons/react";
import Alibaba from "@lobehub/icons/es/Alibaba/components/Color.js";
import Antigravity from "@lobehub/icons/es/Antigravity/components/Color.js";
import Claude from "@lobehub/icons/es/Claude/components/Color.js";
import ClaudeCode from "@lobehub/icons/es/ClaudeCode/components/Color.js";
import Cline from "@lobehub/icons/es/Cline/components/Mono.js";
import Codex from "@lobehub/icons/es/Codex/components/Color.js";
import Cursor from "@lobehub/icons/es/Cursor/components/Mono.js";
import DeepSeek from "@lobehub/icons/es/DeepSeek/components/Color.js";
import Devin from "@lobehub/icons/es/Devin/components/Color.js";
import Doubao from "@lobehub/icons/es/Doubao/components/Color.js";
import Gemini from "@lobehub/icons/es/Gemini/components/Color.js";
import GithubCopilot from "@lobehub/icons/es/GithubCopilot/components/Mono.js";
import Grok from "@lobehub/icons/es/Grok/components/Mono.js";
import HermesAgent from "@lobehub/icons/es/HermesAgent/components/Mono.js";
import HuggingFace from "@lobehub/icons/es/HuggingFace/components/Color.js";
import Kimi from "@lobehub/icons/es/Kimi/components/Color.js";
import Kiro from "@lobehub/icons/es/Kiro/components/Color.js";
import MCP from "@lobehub/icons/es/MCP/components/Mono.js";
import Meta from "@lobehub/icons/es/Meta/components/Color.js";
import Minimax from "@lobehub/icons/es/Minimax/components/Color.js";
import Mistral from "@lobehub/icons/es/Mistral/components/Color.js";
import OpenAI from "@lobehub/icons/es/OpenAI/components/Mono.js";
import OpenCode from "@lobehub/icons/es/OpenCode/components/Mono.js";
import OpenHands from "@lobehub/icons/es/OpenHands/components/Color.js";
import OpenRouter from "@lobehub/icons/es/OpenRouter/components/Color.js";
import Perplexity from "@lobehub/icons/es/Perplexity/components/Color.js";
import Pi from "@lobehub/icons/es/Pi/components/Mono.js";
import Qwen from "@lobehub/icons/es/Qwen/components/Color.js";
import RooCode from "@lobehub/icons/es/RooCode/components/Mono.js";
import Stepfun from "@lobehub/icons/es/Stepfun/components/Mono.js";
import Trae from "@lobehub/icons/es/Trae/components/Color.js";
import Vercel from "@lobehub/icons/es/Vercel/components/Mono.js";
import Windsurf from "@lobehub/icons/es/Windsurf/components/Mono.js";
import XiaomiMiMo from "@lobehub/icons/es/XiaomiMiMo/components/Mono.js";
import Zhipu from "@lobehub/icons/es/Zhipu/components/Color.js";
import { BrandMark, hasBrandMark } from "../brandAssets.jsx";
import { ENTITY_TYPES, SOURCE_TYPES, scoreLabel } from "./aifindData.js";

const marks = {
  "gpt-6-3-astra": OpenAI,
  "gpt-6-2": OpenAI,
  "gemini-4": Gemini,
  "claude-5-6": Claude,
  "claude-fable-opus": Claude,
  "deepseek-v4-1-flash-1214": DeepSeek,
  "deepseek-v4": DeepSeek,
  "grok-4": Grok,
  "qwen-3": Qwen,
  "glm-5": Zhipu,
  "kimi-k3": Kimi,
  "mimo-v2-6": XiaomiMiMo,
  "llama-4": Meta,
  "bytedance-seed": Doubao,
  "minimax-m4": Minimax,
  "mistral-large-4": Mistral,
  "stepfun-step-5": Stepfun,
  "wan-video": Alibaba,
  "codex-cli": Codex,
  antigravity: Antigravity,
  "claude-code": ClaudeCode,
  "deepseek-harness": DeepSeek,
  opencode: OpenCode,
  "pi-agent": Pi,
  cline: Cline,
  "roo-code": RooCode,
  devin: Devin,
  "hermes-agent": HermesAgent,
  "pure-agent": Sparkle,
  openhands: OpenHands,
  cursor: Cursor,
  windsurf: Windsurf,
  trae: Trae,
  "zed-ai": Code,
  kiro: Kiro,
  "github-copilot": GithubCopilot,
  commontraces: Database,
  mcp: MCP,
  openrouter: OpenRouter,
  huggingface: HuggingFace,
  "browser-use": Browser,
  perplexity: Perplexity,
  "vercel-v0": Vercel,
  lmarena: Scales,
};
export function Logo({ entity }) {
  const Icon = marks[entity.id];
  const node = entity.node || { title: entity.name };
  if (!Icon && hasBrandMark(node)) return <BrandMark node={node} />;
  if (Icon) return <span className="brand-mark" aria-hidden="true"><Icon size="100%" /></span>;
  return <span className="brand-mark af-initial" aria-hidden="true">{entity.name[0].toUpperCase()}</span>;
}

const typeLabels = { model: "模型", harness: "Harness", ide: "IDE", infra: "生态" };
export function EntityPill({ type }) {
  return <span className="af-type" title={ENTITY_TYPES[type]}>{typeLabels[type]}</span>;
}

export function TrackTabs({ items, value, onChange, allLabel = "全部", className = "af-tracks" }) {
  return <nav className={className} aria-label="实体赛道">
    {Object.entries({ all: allLabel, ...ENTITY_TYPES }).map(([type, label]) =>
      <button key={type} className={value === type ? "active" : ""} aria-pressed={value === type} onClick={() => onChange(type)}>
        {label}<span>{type === "all" ? items.length : items.filter(item => item.entityType === type).length}</span>
      </button>)}
  </nav>;
}

const relations = { model: "主力模型", harness: "搭配 Harness", ide: "关联 IDE", infra: "关联生态" };
export function RelatedEntities({ entity, byId, dossier, compact = false }) {
  if (!entity.relatedEntities?.length) return null;
  const ids = (compact ? entity.relatedEntities.slice(0, 2) : entity.relatedEntities).filter(id => byId.has(id));
  if (!ids.length) return null;
  return <nav className="af-related" aria-label="关联档案">
    {ids.map(id => {
      const target = byId.get(id);
      const label = target.entityType === entity.entityType ? "同赛道" : relations[target.entityType];
      return <button key={id} onClick={e => { e.stopPropagation(); dossier(id); }}>
        {!compact && <small>{label}</small>}↔ {target.short}
      </button>;
    })}
  </nav>;
}

export function OpenRouterStats({ stats, compact = false }) {
  const { rank, tokenShare, pricing } = stats;
  const share = typeof tokenShare === "number" ? tokenShare + "%" : tokenShare;
  return <div className="af-router">
    <SourceBadge type="openrouter" />
    {rank != null && <b>#{String(rank).replace(/^#/, "")}</b>}
    {share != null && <span>调用占比 {share}</span>}
    {pricing && <span>{compact ? pricing : "实时报价 " + pricing}</span>}
  </div>;
}

export function Picker({ entities, label, value, exclude, onPick }) {
  return <select aria-label={label} value={value} onChange={e => onPick(e.target.value)}>
    {["焦点档案", "从夯到拉", "图鉴节点"].map((group, i) => <optgroup key={group} label={group}>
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
    try {
      if (typeof localStorage === "undefined") return initial;
      return JSON.parse(localStorage.getItem(key)) ?? initial;
    } catch (error) { console.warn(key, error); return initial; }
  });
  const [error, setError] = useState(false);
  return [value, next => {
    set(next);
    try {
      if (typeof localStorage === "undefined") return;
      localStorage.setItem(key, JSON.stringify(next));
    } catch (reason) { console.warn(key, reason); setError(true); }
  }, error ? "存储不可用，本次选择仅在当前页面有效" : "仅本机统计"];
}
