import { useEffect, useState } from "react";
import { ArrowRight, ArrowUUpLeft, Camera, CaretLeft, CaretRight, ChartLineUp, Fire, MagnifyingGlass, PaperPlaneRight, Pause, Play, Sword, X, ChatsCircle } from "@phosphor-icons/react";
import { comments, flagships, headlines, matchesSourceType, presets, scoreLabel, searchEntities } from "./aifindData.js";
import { EntityPill, Logo, OpenRouterStats, RelatedEntities, SourceBadge, SourceChips, TrackTabs } from "./shared.jsx";

const orbits = ["gpt-6-3-astra", "gemini-4", "deepseek-v4-1-flash-1214", "mimo-v2-6", "claude-code", "minimax-m4"];
const lists = [
  ["本周最挨骂", Fire, [
    ["llama-4", "Meta Llama 4 Maverick", "跌至第 32 名", "特供版翻车"],
    ["devin", "Cognition Devin", "实测 3/20", "实习生月薪 500 刀"],
    ["perplexity", "Perplexity", "隐身爬虫", "被站长点名"],
  ]],
  ["本周真复活", ChartLineUp, [
    ["deepseek-v4-1-flash-1214", "DeepSeek V4.1 Flash 1214", "SWE-sweep 13.1", "一毛五还送昇腾联训"],
    ["codex-cli", "Codex CLI", "97.85% 缓存", "21 行交卷"],
    ["gemini-4", "Google Gemini 4", "三连 HN 热榜", "元素周期表刷屏"],
  ]],
  ["回旋镖大赏", ArrowUUpLeft, [
    ["claude-code", "Claude Code", "封壳连环反转", "封完又松口"],
    ["minimax-m4", "MiniMax M4", "一周暂停开源", "干杯后变脸"],
    ["cursor", "Cursor", "27 模型周额度墙", "200 刀碰壁"],
  ]],
];
const prompts = ["查 DeepSeek-V4.1-Flash-1214、GPT-6.3 Astra 或 Gemini 4，看一手实锤", "输入 DeepSeek-V4.1-Flash-1214 vs MiniMax M4，同赛道对线", "查 Claude Code vs Codex CLI，看缓存命中与真实成本"];

function Search({ entities, dossier, duel }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setIndex(i => (i + 1) % prompts.length), 4000);
    return () => clearInterval(timer);
  }, []);
  const [first, second] = query.trimStart().split(/\s+vs\.?\s*/i);
  const left = second === undefined ? null : searchEntities(entities, first)[0];
  const results = open ? searchEntities(entities, second ?? first).filter(e => e !== left).slice(0, 8) : [];
  const choose = e => left ? duel(left.id, e.id) : dossier(e.id);
  return <div className="af-search">
    <h1>在刷榜时代，查清每个 AI 的真实成分<span>。</span></h1>
    <form role="search" onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
      onSubmit={e => { e.preventDefault(); if (results.length && (left || second === undefined)) choose(results[0]); else setOpen(true); }}>
      <MagnifyingGlass size={21} weight="bold" />
      <input type="search" aria-label="搜索实体或输入 A vs B" placeholder={prompts[index]} value={query} onFocus={() => setOpen(true)}
        onKeyDown={e => { if (e.key === "Escape") setOpen(false); }} onChange={e => { setQuery(e.target.value); setOpen(true); }} />
      <button className="af-solid">{second === undefined ? "查成分" : "去对线"} <ArrowRight weight="bold" /></button>
      {open && <div className="af-results">
        {second !== undefined && !left ? "没找到左方，请检查名称" : results.length ? results.map(e =>
          <button type="button" key={e.id} onClick={() => choose(e)}><Logo entity={e} />{left && left.short + " vs "}{e.name}<small>{e.node?.date} {e.tier}</small></button>
        ) : "没查到这个名字，试试型号或品牌"}
      </div>}
    </form>
    <div className="af-hot"><b><Fire weight="fill" /> 热搜</b>
      <button onClick={() => dossier("deepseek-v4-1-flash-1214")}>DeepSeek 1214</button>
      <button onClick={() => dossier("gemini-4")}>Gemini 4</button>
      <button onClick={() => dossier("mimo-v2-6")}>小米 MiMiMo</button>
      <button onClick={() => duel("codex-cli", "claude-code")}>Codex CLI vs Claude Code</button>
    </div>
  </div>;
}

function Ticker() {
  const [paused, pause] = useState(false);
  const [hidden, hide] = useState(false);
  const [posts, setPosts] = useState([]);
  if (hidden) return <button className="af-reopen" onClick={() => hide(false)}>显示实测弹幕</button>;
  return <div className="af-ticker">
    <b><ChatsCircle size={18} weight="fill" /> 实测弹幕</b>
    <div className="af-window"><div className="af-scroll" key={posts.length} style={{ animationPlayState: paused ? "paused" : "running" }}>
      {[0, 1].map(copy => <div key={copy} aria-hidden={!!copy}>
        {posts.map((text, i) => <span key={i}>我 · {text}</span>)}
        {comments.map(([text, url]) => <a key={url} href={url} target="_blank" rel="noreferrer" tabIndex={copy ? -1 : 0}>{text}</a>)}
      </div>)}
    </div></div>
    <button onClick={() => pause(!paused)} aria-label={paused ? "继续" : "暂停"}>{paused ? <Play /> : <Pause />}<span>{paused ? "继续" : "暂停"}</span></button>
    <button onClick={() => hide(true)} aria-label="关闭弹幕"><X /></button>
    <form onSubmit={e => {
      e.preventDefault();
      const input = e.currentTarget.elements.post;
      if (input.value.trim()) setPosts([input.value.trim(), ...posts]);
      input.value = "";
    }}>
      <input name="post" maxLength={60} placeholder="发条弹幕" aria-label="发条弹幕（本页可见）" /><button aria-label="发射"><PaperPlaneRight weight="fill" /></button>
    </form>
  </div>;
}

export function AifindHomeView({ entities, byId, mode, dossier, duel, share, archive, openVerdict, rankingCount, focusTypes, setFocusTypes }) {
  const [page, setPage] = useState(0);
  const [tab, setTab] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setPage(i => (i + 1) % headlines.length), 8000);
    return () => clearInterval(timer);
  }, [paused]);
  const lead = headlines[page];
  const [track, setTrack] = useState("all");
  const [keyword, setKeyword] = useState("");
  const matches = searchEntities(flagships, keyword).filter(e =>
    !focusTypes.length || focusTypes.some(t => matchesSourceType(e, t)));
  const focus = matches.filter(e => track === "all" || e.entityType === track);
  const roast = mode === "roast";
  return <main className="af af-home">
    <section className="af-lead" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }}>
      <b><ArrowUUpLeft weight="bold" size={16} /> {lead.tag ?? "本周最大回旋镖"}</b>
      <button className="af-title" onClick={() => dossier(lead.id)}>{lead.title.match(/[^：]+：?/g).map(part => <span key={part}>{part}</span>)}</button>
      <div className="af-dates">{lead.dates.map(date => <time key={date}>{date}</time>)}</div>
      <button className="af-jump" onClick={() => dossier(lead.id)}>直看档案 ↗</button>
      <button onClick={() => share(lead.id, "event")}><Camera /> 9:16 出图</button>
      <div className="af-turn">{[-1, 1].map(n => <button key={n} aria-label={n < 0 ? "上一条" : "下一条"} onClick={() => setPage((page + n + headlines.length) % headlines.length)}>{n < 0 ? <CaretLeft /> : <CaretRight />}</button>)}</div>
    </section>
    <section className="af-hero">
      <Search {...{ entities, dossier, duel }} />
      <div className="af-orbits" aria-label="实测段位">
        {orbits.map(id => byId.get(id)).map(e =>
          <button key={e.id} onClick={() => dossier(e.id)} title={e.tier}>
            <Logo entity={e} /><strong>{scoreLabel(e)}</strong>{e.short}
          </button>)}
      </div>
    </section>
    <Ticker />
    <div className="af-section"><h2>本周热榜</h2><small>12.08 — 12.15</small>{openVerdict ? <button onClick={openVerdict}>从夯到拉 {rankingCount} 条 <ArrowRight /></button> : <span>分差对照 80 分线</span>}</div>
    <div className="af-mobile-tabs">{lists.map(([title], i) => <button key={title} aria-pressed={tab === i} onClick={() => setTab(i)}>{title.replace(/本周|大赏/g, "")}</button>)}</div>
    <div className="af-lists">{lists.map(([title, Icon, items], i) =>
      <section className={"af-list af-paper" + (tab === i ? " current" : "")} key={title}>
        <h3><Icon weight="fill" size={20} />{title}</h3>
        {items.map(([id, name, fact, joke], j) => {
          const e = byId.get(id);
          return <button className="af-rank" key={id} onClick={() => dossier(id)}>
            <i>0{j + 1}</i><Logo entity={e} /><b>{name}</b><span>{roast ? joke : fact}</span>
            <strong>{scoreLabel(e)}</strong><small className={e.score >= 80 ? "up" : ""}>{e.score >= 80 ? "+" : ""}{(e.score - 80).toFixed(1)}</small>
          </button>;
        })}
      </section>)}</div>
    <div className="af-section"><h2>焦点档案</h2><small aria-live="polite">{focus.length} / {flagships.length}</small>
      <button onClick={() => archive()}>全量图鉴 <ArrowRight /></button></div>
    <div className="af-focus-tools">
      <TrackTabs items={matches} value={track} onChange={setTrack} />
      <label className="af-quick-search"><MagnifyingGlass size={16} />
        <input type="search" value={keyword} onChange={e => setKeyword(e.target.value)} placeholder="筛选名称、厂商或标签" aria-label="筛选焦点档案" />
      </label>
    </div>
    <SourceChips selected={focusTypes} onChange={setFocusTypes} />
    {!focus.length && <div className="af-no-events">没有匹配的档案
      <button onClick={() => { setKeyword(""); setTrack("all"); setFocusTypes([]); }}>清除筛选</button>
    </div>}
    <div className="af-grid">{focus.map(e =>
      <article className="af-card af-paper" key={e.id}>
        <button className="af-identity" onClick={() => dossier(e.id)}><Logo entity={e} /><span><b title={e.name}>{e.short}</b><small><EntityPill type={e.entityType} /> {e.tier}</small></span><strong>{scoreLabel(e)}</strong></button>
        <p>{roast ? e.quip : e.summary}</p>
        {e.openRouterStats && <OpenRouterStats stats={e.openRouterStats} compact />}
        <div className="af-evidence">
          {e.sourceTypes.slice(0, 4).map(type => <SourceBadge key={type} type={type} />)}
          {e.sourceTypes.length > 4 && <small>+{e.sourceTypes.length - 4}</small>}
        </div>
        <RelatedEntities entity={e} byId={byId} dossier={dossier} compact />
        <div className="af-actions">
          <button onClick={() => dossier(e.id)}><MagnifyingGlass /> 查档案</button>
          <button onClick={() => duel(e.id)}><Sword /> 拉对线</button>
          <button onClick={() => share(e.id)}><Camera /> 出图</button>
        </div>
      </article>)}</div>
  </main>;
}
