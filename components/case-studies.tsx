"use client";

import * as D from "@/lib/data";
import { Icons } from "./icons";
import { Chips, PageHead, Rich, Slot } from "./ui";

function Rows({ rows, compact = false }: { rows: D.Row[]; compact?: boolean }) {
  return (
    <>
      {rows.map(([h, body]) => (
        <div key={h} className={`grid gap-x-7 gap-y-2 border-t border-line first:border-t-0 first:pt-0 ${compact ? "gap-x-[18px] py-3.5 sm:grid-cols-[110px_minmax(0,1fr)]" : "py-6 sm:grid-cols-[150px_minmax(0,1fr)]"}`}>
          <h3 className={`font-body font-bold tracking-normal text-mute ${compact ? "text-[.92rem]" : "text-base"}`}>{h}</h3>
          {typeof body === "string"
            ? <p className="text-ink2"><Rich text={body} /></p>
            : (
              <ul className="grid gap-3">
                {body.map(([lead, t], i) => (
                  <li key={i} className="text-ink2">{lead && <b className="text-ink">{lead}. </b>}<Rich text={t} /></li>
                ))}
              </ul>
            )}
        </div>
      ))}
    </>
  );
}

function CaseStudyView({ c }: { c: D.CaseStudy }) {
  return (
    <article className="grid items-start gap-[clamp(28px,5vw,72px)] lg:grid-cols-[minmax(0,.7fr)_minmax(0,1.4fr)]">
      <aside className="mb-2 grid gap-4 lg:sticky lg:top-[92px] lg:mb-0">
        <h2 className="text-[clamp(1.9rem,3.4vw,2.8rem)] font-bold">{c.title}</h2>
        <p className="text-mute">{c.sub}</p>
        <Chips items={c.tags} tight />
        <dl className="mt-2 grid border-t border-line">
          {c.kpis.map(([n, l]) => (
            <div key={l} className="border-b border-line py-4">
              <dt className="font-display text-[2.1rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-accent">{n}</dt>
              <dd className="text-[14.5px] text-mute">{l}</dd>
            </div>
          ))}
        </dl>
      </aside>
      <div>
        <Rows rows={c.rows} />
        <div className="mt-2.5 grid gap-2.5 rounded-[22px] bg-accent-soft p-[clamp(22px,3vw,32px)]">
          <h3 className="text-[1.15rem] text-accent">Overall assessment</h3>
          <p className="text-[1.1rem] leading-[1.6]"><Rich text={c.assessment} /></p>
        </div>
      </div>
    </article>
  );
}

function Rebuilds() {
  return (
    <div className="grid gap-7">
      {D.REBUILDS.map((r) => (
        <article key={r.key} className="grid items-start gap-[clamp(20px,3vw,40px)] rounded-[26px] border border-line bg-surface p-[clamp(16px,2.4vw,26px)] lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)]">
          <Slot src={D.IMAGES.rebuilds[r.key]} label={`${r.name} home page`} ratio="16 / 10" hint={`IMAGES.rebuilds.${r.key}`} />
          <div className="grid min-w-0 gap-3.5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5">
              <h3 className="text-[1.6rem]">{r.name}</h3>
              <a className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-accent [overflow-wrap:anywhere]" href={r.href} target="_blank" rel="noreferrer">{r.url} {Icons.ext}</a>
            </div>
            <Chips items={r.tags} tight />
            <div><Rows compact rows={[["Client goal", r.goal], ["The problem", r.problem], ["Expectations", r.expect], ["Challenge", r.challenge]]} /></div>
            <blockquote className="m-0 grid gap-1.5 rounded-[14px] bg-bg2 px-[18px] py-4">
              <p className="italic">{r.quote}</p>
              <cite className="text-sm not-italic text-mute">{r.by}</cite>
            </blockquote>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function CaseStudies({ tab, setTab }: { tab: string; setTab: (t: string) => void }) {
  const c = D.CASES.find((x) => x.id === tab);
  const tabs: [string, string][] = [...D.CASES.map((x): [string, string] => [x.id, x.tab]), ["rebuilds", "Website rebuilds"]];
  return (
    <section className="pb-[clamp(56px,9vw,112px)] pt-[clamp(40px,7vw,88px)]">
      <div className="wrap">
        <PageHead title="Case studies">Each one has the context, the tools we communicated in, what made it hard, and my own assessment. Highlighted [brackets] are placeholders still to fill in.</PageHead>
        <div role="tablist" aria-label="Case studies" className="mb-[clamp(28px,4vw,44px)] flex w-fit max-w-full flex-wrap gap-1.5 rounded-[20px] border border-line bg-surface p-1.5 sm:rounded-full">
          {tabs.map(([id, t]) => (
            <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)}
              className={`rounded-full px-[13px] py-2 text-sm font-semibold sm:px-[18px] sm:py-[9px] sm:text-[15px] ${tab === id ? "bg-accent text-accent-ink" : "text-mute"}`}>{t}</button>
          ))}
        </div>
        {tab === "rebuilds" || !c ? <Rebuilds /> : <CaseStudyView c={c} key={c.id} />}
      </div>
    </section>
  );
}
