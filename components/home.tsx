"use client";

import { useState } from "react";
import * as D from "@/lib/data";
import { Icons } from "./icons";
import { Chips, Section, Slot } from "./ui";
import type { Go } from "./portfolio";

function Hero({ go }: { go: Go }) {
  return (
    <section className="bg-[radial-gradient(60%_70%_at_85%_0%,color-mix(in_srgb,var(--accent)_14%,transparent),transparent_70%)] pb-[clamp(48px,7vw,96px)] pt-[clamp(40px,6vw,88px)]">
      <div className="wrap grid items-center gap-[clamp(32px,5vw,72px)] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,.75fr)]">
        <div className="min-w-0">
          <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-[7px] text-sm font-semibold">
            <i aria-hidden="true" className="size-2 rounded-full bg-accent shadow-[0_0_0_4px_color-mix(in_srgb,var(--accent)_22%,transparent)]" />
            Open to remote Customer Success roles
          </p>
          <h1 className="font-bold text-5xl md:text-7xl mb-4 uppercase">Atang Agwom</h1>
          <h1 className="text-lg font-bold leading-[1.02] tracking-[-0.035em]">
            I keep recurring revenue renewing, and I can show the numbers.
          </h1>
          <p className="mt-[22px] max-w-[52ch] text-[clamp(1.05rem,1.6vw,1.25rem)] text-mute">
            {D.HERO.name} · {D.HERO.role} · SaaS and managed hosting. Based in Nigeria (WAT), with UK/EU and US East overlap.
          </p>
          <div className="mt-[30px] flex flex-wrap gap-3">
            <button className="btn btn-primary" onClick={() => go("home", "playbook")}>View my work {Icons.arrow}</button>
            <a className="btn btn-ghost" href={D.LINKS.calendly} target="_blank" rel="noreferrer">Book a call {Icons.ext}</a>
          </div>
          <Chips items={D.HERO.chips} className="mt-[30px]" />
        </div>

        <div className="relative max-w-[460px] pb-[84px] sm:pb-[70px] lg:max-w-none lg:pb-16">
          <Slot src={D.IMAGES.portrait} label="Your portrait" ratio="4 / 5" hint="Set IMAGES.portrait in lib/data.ts" className="!rounded-[28px]" />
          <dl className="glass absolute inset-x-3.5 bottom-0 grid px-5 py-1.5 shadow-soft lg:-left-7 lg:right-5">
            {D.HERO.stats.map(([n, l]) => (
              <div key={l} className="flex items-baseline justify-between gap-4 border-b border-glass-line py-3 last:border-0">
                <dt className="whitespace-nowrap font-display text-[1.4rem] font-extrabold tracking-[-0.03em] text-accent sm:text-[1.7rem]">{n}</dt>
                <dd className="text-right text-[13.5px] leading-[1.35] text-mute">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <Section id="about" title="About">
      <div className="grid items-start gap-[clamp(32px,5vw,72px)] lg:grid-cols-[minmax(0,1.5fr)_minmax(0,.8fr)]">
        <div className="grid max-w-[64ch] gap-[18px]">
          {D.ABOUT.map((p, i) => <p key={i} className={i === 0 ? "font-display text-[clamp(1.2rem,2vw,1.5rem)] leading-[1.5] tracking-[-0.01em]" : ""}>{p}</p>)}
        </div>
        <dl className="grid border-t border-line">
          {D.ABOUT_FACTS.map(([a, b]) => (
            <div key={a} className="border-b border-line py-[18px]">
              <dt className="font-display text-[1.35rem] font-bold text-accent">{a}</dt>
              <dd className="text-[15px] text-mute">{b}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}

function Playbook() {
  const [i, setI] = useState(0);
  const s = D.PLAYBOOK[i];
  return (
    <Section id="playbook" title="How I run an account" kicker="Five habits that carry a customer from signing to renewal. Pick one to see where it paid off.">
      <div className="grid items-start gap-[clamp(24px,4vw,56px)] lg:grid-cols-[minmax(0,.7fr)_minmax(0,1.3fr)]">
        <ol role="tablist" aria-label="Account lifecycle" className="relative flex gap-1 overflow-x-auto pb-1.5 lg:grid lg:overflow-visible lg:pb-0 before:absolute before:inset-y-[22px] before:left-[17px] before:hidden before:w-0.5 before:bg-line lg:before:block">
          {D.PLAYBOOK.map((x, k) => {
            const state = k < i ? "done" : k === i ? "now" : "";
            return (
              <li key={x.t}>
                <button role="tab" aria-selected={k === i} onClick={() => setI(k)}
                  className={`relative flex w-auto items-center gap-4 whitespace-nowrap rounded-xl px-3.5 py-2 text-left font-display text-[1.1rem] font-semibold hover:text-ink lg:w-full lg:py-2.5 lg:pl-1.5 lg:pr-2 lg:text-[1.35rem] ${state === "now" ? "text-ink" : "text-mute"}`}>
                  <span aria-hidden="true" className={`relative z-[1] size-3.5 flex-none rounded-full border-2 lg:size-6 ${state === "done" ? "border-accent bg-accent" : state === "now" ? "border-accent bg-bg shadow-[0_0_0_5px_color-mix(in_srgb,var(--accent)_22%,transparent)]" : "border-line bg-bg"}`} />
                  <span>{x.t}</span>
                </button>
              </li>
            );
          })}
        </ol>
        <article role="tabpanel" key={s.t} className="glass grid min-h-[330px] content-start gap-[18px] p-[clamp(24px,3.4vw,40px)] shadow-soft">
          <h3 className="text-[clamp(1.5rem,2.6vw,2.1rem)]">{s.h}</h3>
          <p className="text-ink2">{s.p}</p>
          <p className="flex flex-col gap-0.5 rounded-[14px] bg-accent-soft px-[18px] py-4">
            <span className="text-[13px] text-mute">Where it showed up</span>
            <b className="font-display text-xl text-accent">{s.proof}</b>
          </p>
          <div className="flex gap-2.5">
            <button className="btn btn-sm btn-ghost" disabled={i === 0} onClick={() => setI(i - 1)}>Previous</button>
            <button className="btn btn-sm btn-ghost" disabled={i === D.PLAYBOOK.length - 1} onClick={() => setI(i + 1)}>Next</button>
          </div>
        </article>
      </div>
    </Section>
  );
}

function Selected({ go }: { go: Go }) {
  return (
    <Section id="selected" title="Selected work" kicker="Two places this approach played out, with the numbers to show for it.">
      <div className="mb-7 grid gap-5 lg:grid-cols-2">
        {D.SELECTED.map((s) => (
          <article key={s.big} className="grid content-start gap-3.5 rounded-3xl border border-line bg-surface p-[clamp(24px,3vw,36px)]">
            <p className="font-display text-[clamp(2.4rem,5vw,3.6rem)] font-extrabold leading-none tracking-[-0.04em] text-accent">{s.big}</p>
            <h3 className="text-[1.4rem] font-semibold">{s.h}</h3>
            <p className="text-mute">{s.who}</p>
            <Chips items={s.tags} tight />
          </article>
        ))}
      </div>
      <button className="btn btn-ghost" onClick={() => go("case-studies")}>Read the case studies {Icons.arrow}</button>
    </Section>
  );
}

function Experience() {
  const [i, setI] = useState(0);
  const r = D.EXPERIENCE[i];
  return (
    <Section id="experience" title="Experience">
      <div className="grid items-start gap-[clamp(24px,4vw,56px)] lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.5fr)]">
        <div role="tablist" aria-label="Roles" className="flex gap-2 overflow-x-auto pb-2 lg:sticky lg:top-[88px] lg:grid lg:gap-1.5 lg:overflow-visible lg:pb-0">
          {D.EXPERIENCE.map((x, k) => (
            <button key={x.role + x.org} role="tab" aria-selected={k === i} onClick={() => setI(k)}
              className={`grid min-w-[210px] gap-px rounded-[14px] border px-4 py-3.5 text-left lg:min-w-0 ${k === i ? "border-line bg-surface shadow-soft" : "border-transparent hover:bg-bg2"}`}>
              <b className={`font-display text-[1.08rem] font-semibold ${k === i ? "text-accent" : ""}`}>{x.role}</b>
              <span className="text-[14.5px] text-mute">{x.org}</span>
              <small className="text-[13px] text-warm">{x.when}</small>
            </button>
          ))}
        </div>
        <article role="tabpanel" key={i} className="grid content-start gap-3.5">
          <h3 className="text-[clamp(1.6rem,2.8vw,2.3rem)]">{r.role}</h3>
          <p className="text-mute">{r.org} · {r.where} · {r.when}</p>
          <ul className="mt-2.5 grid gap-3.5">
            {r.pts.map((p, k) => (
              <li key={k} className="relative pl-[22px] text-ink2 before:absolute before:left-0 before:top-[.7em] before:h-0.5 before:w-2.5 before:bg-accent">{p}</li>
            ))}
          </ul>
        </article>
      </div>
    </Section>
  );
}

function Certs() {
  return (
    <Section id="certifications" title="Certifications" kicker="Credentials I have completed, with the date earned and a link to verify each one.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {D.CERTS.map((c) => {
          const img = D.IMAGES.certificates[c.key];
          return (
            <article key={c.key} className="grid min-w-0 content-start gap-2.5 rounded-[22px] border border-line bg-surface p-[18px]">
              <Slot src={img} label="Certificate image" hint={`IMAGES.certificates.${c.key}`} />
              <h3 className="mt-1.5 text-[1.15rem] font-semibold leading-[1.2]">{c.title}</h3>
              <p className="text-mute">{c.by}</p>
              <p className="text-[14.5px] font-semibold">{c.date}</p>
              <dl className="grid gap-1.5 text-[13.5px]">
                {c.ids.map(([a, b]) => (
                  <div key={a}><dt className="text-mute">{a}</dt><dd className="tabular-nums [overflow-wrap:anywhere]">{b}</dd></div>
                ))}
              </dl>
              <div className="flex flex-wrap gap-3.5">
                {c.verify && <a className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-accent" href={c.verify} target="_blank" rel="noreferrer">Verify online {Icons.ext}</a>}
                {img && <a className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-accent" href={img} target="_blank" rel="noreferrer">View certificate {Icons.ext}</a>}
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

function Toolkit() {
  return (
    <Section id="skills" title="Skills and tools">
      <div className="grid gap-[clamp(24px,4vw,48px)] lg:grid-cols-3">
        <div><h3 className="mb-3.5 text-[1.15rem]">Core skills</h3><Chips items={D.SKILLS} /></div>
        <div><h3 className="mb-3.5 text-[1.15rem]">Tools</h3><Chips items={D.TOOLS} /></div>
        <div><h3 className="mb-3.5 text-[1.15rem]">Education</h3><p>{D.EDUCATION}</p></div>
      </div>
    </Section>
  );
}

function Resume() {
  return (
    <Section id="resume" title="Resume">
      <div className="glass flex flex-wrap items-center justify-between gap-5 p-[clamp(22px,3vw,34px)]">
        <div><h3 className="text-2xl">Atang Agwom, Resume</h3><p className="text-mute">Customer Success Manager · PDF</p></div>
        {D.LINKS.resume
          ? <a className="btn btn-primary" href={D.LINKS.resume} target="_blank" rel="noreferrer">Download PDF {Icons.ext}</a>
          : <span className="ph">[Add resume link: LINKS.resume in lib/data.ts]</span>}
      </div>
    </Section>
  );
}

function CopyEmail() {
  const [ok, setOk] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(D.LINKS.email); setOk(true); setTimeout(() => setOk(false), 1800); }
    catch {
      const el = document.getElementById("email-text");
      if (el) { const r = document.createRange(); r.selectNodeContents(el); const s = window.getSelection(); s?.removeAllRanges(); s?.addRange(r); }
    }
  };
  return (
    <p className="mt-[26px] flex flex-wrap items-center gap-2.5">
      <a id="email-text" className="font-semibold [overflow-wrap:anywhere]" href={`mailto:${D.LINKS.email}`}>{D.LINKS.email}</a>
      <button className="icon-btn !size-[30px]" onClick={copy} aria-label="Copy email address">{ok ? Icons.check : Icons.copy}</button>
      <span className="sr-only" aria-live="polite">{ok ? "Email copied" : ""}</span>
    </p>
  );
}

function Contact() {
  return (
    <Section id="contact" className="bg-bg2">
      <h2 className="max-w-[16ch] text-[clamp(2.4rem,6.4vw,5.2rem)] font-extrabold leading-[1.02] tracking-[-0.035em]">Let&apos;s talk about your retention numbers.</h2>
      <p className="mt-5 max-w-[52ch] text-[clamp(1.05rem,1.6vw,1.25rem)] text-mute">I&apos;m always open to conversations about Customer Success roles in SaaS.</p>
      <div className="mt-7 flex flex-wrap gap-3">
        <a className="btn btn-primary" href={D.LINKS.calendly} target="_blank" rel="noreferrer">Book a call {Icons.ext}</a>
        <a className="btn btn-ghost" href={D.LINKS.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn {Icons.ext}</a>
      </div>
      <CopyEmail />
    </Section>
  );
}

export default function Home({ go }: { go: Go }) {
  return (<><Hero go={go} /><About /><Playbook /><Selected go={go} /><Experience /><Certs /><Toolkit /><Resume /><Contact /></>);
}
