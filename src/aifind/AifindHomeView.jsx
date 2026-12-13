import { useEffect, useState } from "react";
import { ArrowRight, ArrowUUpLeft, Camera, CaretLeft, CaretRight, ChartLineUp, Fire, MagnifyingGlass, PaperPlaneRight, Pause, Play, Sword, X, ChatsCircle } from "@phosphor-icons/react";
import { comments, flagships, headlines, matchesSourceType, searchEntities } from "./aifindData.js";
import { Logo, SourceBadge, SourceFilter } from "./shared.jsx";

const lists = [
  ["本周最挨骂", Fire, [
    ["anthropic", "单轮 202 元", "醒来号还在吗"],
    ["bytedance-seed", "9 人直报", "老板亲自调度"],
    ["kimi-3-1-pro", "透明度 68", "高模谁做的"],
  ]],
  ["本周真复活", ChartLineUp, [
    ["minimax-m4", "开源第 1", "ICU 健美王"],
    ["happywan", "价格约 1/3", "嘴硬真香"],
    ["qwen-3-8-max", "前端外打平 K3", "低调交卷"],
  ]],
  ["回旋镖大赏", ArrowUUpLeft, [
    ["minimax-m4", "一周暂停开源", "干杯后变脸"],
    ["anthropic", "捐股可撤销", "赎罪券到期"],
    ["chatgpt-6-astra", "场景一致性 88", "偷头骑手"],
  ]],
];
const prompts = ["查 MiniMax M4，22 块跑赢了谁？", "输入 Kimi vs Astra，看看谁在真干活", "Anthropic 的 14.8 分扣在哪？"];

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
      <button onClick={() => duel("kimi-3-1-pro", "chatgpt-6-astra")}>Kimi vs Astra</button>
      <button onClick={() => dossier("minimax-m4")}>M4 暂停开源</button>
      <button onClick={() => dossier("anthropic")}>IPO 套现</button>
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

export function AifindHomeView({ entities, byId, mode, dossier, duel, share, archive, openVerdict, sourceType, setSourceType }) {
  const [page, setPage] = useState(0);
  const [tab, setTab] = useState(0);
  const lead = headlines[page];
  const focus = flagships.filter(entity => matchesSourceType(entity, sourceType));
  const roast = mode === "roast";
  return <main className="af af-home">
    <section className="af-lead">
      <b><ArrowUUpLeft weight="bold" size={16} /> 本周最大回旋镖</b>
      <button className="af-title" onClick={() => dossier(lead.id)}>{lead.title.match(/[^：]+：?/g).map(part => <span key={part}>{part}</span>)}</button>
      <div className="af-dates">{lead.dates.map(date => <time key={date}>{date}</time>)}</div>
      <button className="af-jump" onClick={() => dossier(lead.id)}>直看档案 ↗</button>
      <button onClick={() => share(lead.id, "event")}><Camera /> 9:16 出图</button>
      <div className="af-turn">{[-1, 1].map(n => <button key={n} aria-label={n < 0 ? "上一条" : "下一条"} onClick={() => setPage((page + n + headlines.length) % headlines.length)}>{n < 0 ? <CaretLeft /> : <CaretRight />}</button>)}</div>
    </section>
    <section className="af-hero">
      <Search {...{ entities, dossier, duel }} />
      <div className="af-orbits" aria-label="实测段位">
        {[0, 2, 1, 3, 4, 5].map(i => flagships[i]).map(e =>
          <button key={e.id} onClick={() => dossier(e.id)} title={e.tier}>
            <Logo entity={e} /><strong>{e.score}</strong>{e.short}
          </button>)}
      </div>
    </section>
    <Ticker />
    <div className="af-section"><h2>本周热榜</h2><small>12.07 — 12.13</small>{openVerdict ? <button onClick={openVerdict}>从夯到拉 81 条 <ArrowRight /></button> : <span>分差对照 80 分线</span>}</div>
    <div className="af-mobile-tabs">{lists.map(([title], i) => <button key={title} aria-pressed={tab === i} onClick={() => setTab(i)}>{title.replace(/本周|大赏/g, "")}</button>)}</div>
    <div className="af-lists">{lists.map(([title, Icon, items], i) =>
      <section className={"af-list af-paper" + (tab === i ? " current" : "")} key={title}>
        <h3><Icon weight="fill" size={20} />{title}</h3>
        {items.map(([id, fact, joke], j) => {
          const e = byId.get(id);
          return <button className="af-rank" key={id} onClick={() => dossier(id)}>
            <i>0{j + 1}</i><Logo entity={e} /><b>{e.short}</b><span>{roast ? joke : fact}</span>
            <strong>{e.score}</strong><small className={e.score >= 80 ? "up" : ""}>{e.score >= 80 ? "+" : ""}{(e.score - 80).toFixed(1)}</small>
          </button>;
        })}
      </section>)}</div>
    <div className="af-section"><h2>焦点档案</h2><small>{focus.length} / {flagships.length}</small>
      <SourceFilter value={sourceType} onChange={setSourceType} />
      <button onClick={() => archive()}>全量图鉴 <ArrowRight /></button></div>
    {!focus.length && <p>焦点档案暂无这类信源。<button onClick={() => archive()}>去图鉴查找 ↗</button></p>}
    <div className="af-grid">{focus.map(e =>
      <article className="af-card af-paper" key={e.id}>
        <button className="af-identity" onClick={() => dossier(e.id)}><Logo entity={e} /><span><b>{e.name}</b><small>{e.tier}</small></span><strong>{e.score}</strong></button>
        <p><SourceBadge type={sourceType === "all" ? e.sourceType : sourceType} /> {roast ? e.quip : e.data}</p>
        <div className="af-actions">
          <button onClick={() => dossier(e.id)}><MagnifyingGlass /> 查档案</button>
          <button onClick={() => duel(e.id)}><Sword /> 拉对线</button>
          <button onClick={() => share(e.id)}><Camera /> 出图</button>
        </div>
      </article>)}</div>
  </main>;
}
