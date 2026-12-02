"use client";

import * as D from "@/lib/data";
import { Icons } from "./icons";
import { Chips, PageHead, Quote, Section, Slot } from "./ui";

const P = D.IMAGES;

export default function Personal() {
  return (
    <>
      <section className="pb-[clamp(56px,9vw,112px)] pt-[clamp(40px,7vw,88px)]">
        <div className="wrap">
          <PageHead title="Beyond the work">The things that shaped how I think and how I show up for customers.</PageHead>
          <div className="grid items-start gap-[clamp(28px,5vw,72px)] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,.9fr)]">
            <div className="grid max-w-[64ch] gap-[18px]">{D.LIFE.map((p, i) => <p key={i}>{p}</p>)}</div>
            <Quote q={D.QUOTE} />
          </div>
        </div>
      </section>

      <Section id="soccer" title="Soccer" kicker="Football is one of life's great teachers and one of its great inspirations.">
        <div className="mb-8 grid items-start gap-[clamp(28px,5vw,72px)] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,.9fr)]">
          <Quote q={D.SOCCER.quote} />
          <div className="grid max-w-[64ch] gap-[18px]"><p>{D.SOCCER.p}</p><p className="text-mute">Favorite club: {D.SOCCER.club}</p></div>
        </div>
        <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
          <Slot src={P.footballVideo} video label="Match video" ratio="16 / 10" hint="Set IMAGES.footballVideo" className="col-span-2" />
          {D.SOCCER.photos.map(([k, l]) => <Slot key={k} src={P.football[k]} label={l} hint={`IMAGES.football.${k}`} />)}
        </div>
      </Section>

      <Section id="chess" title="Chess">
        <div className="grid items-start gap-[clamp(28px,5vw,72px)] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,.9fr)]">
          <Quote q={D.CHESS.quote} />
          <div className="grid max-w-[64ch] gap-[18px]">
            <p>What&apos;s your Elo? Let&apos;s play chess.</p>
            <p><a className="btn btn-sm btn-ghost" href={D.LINKS.chess || `https://www.chess.com/member/${D.CHESS.handle}`} target="_blank" rel="noreferrer">Chess.com: {D.CHESS.handle} {Icons.ext}</a></p>
          </div>
        </div>
      </Section>

      <Section id="reading" title="Reading" kicker="Books that have impacted me most.">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-[22px] sm:grid-cols-3 lg:grid-cols-5">
          {D.BOOKS.map(([t, a]) => (
            <li key={t} className="grid min-w-0 content-start gap-1">
              <Slot src={P.books[t]} label={t} ratio="2 / 3" hint="IMAGES.books" />
              <b className="mt-1.5 text-[14.5px] leading-[1.3]">{t}</b>
              {a && <span className="text-[13px] text-mute">{a}</span>}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="anime" title="Manga and anime" kicker="My favorites, with my take on each.">
        <div className="grid gap-[22px]">
          {D.ANIME.map((a) => (
            <article key={a.t} className="grid items-start gap-[clamp(16px,3vw,32px)] border-t border-line py-[22px] grid-cols-[100px_minmax(0,1fr)] sm:grid-cols-[150px_minmax(0,1fr)]">
              <Slot src={P.anime[a.t]} label={`${a.t} poster`} ratio="2 / 3" hint="IMAGES.anime" />
              <div className="grid gap-2.5">
                <h3 className="text-[1.6rem]">{a.t}</h3>
                <p className="text-mute">{a.by}</p>
                <p>{a.p}</p>
                <p className="rounded-xl bg-accent-soft px-4 py-3"><b>My take. </b>{a.take}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="gaming" title="Console gaming">
        <div className="grid items-start gap-[clamp(28px,5vw,72px)] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,.9fr)]">
          <p className="max-w-[64ch] font-display text-[clamp(1.2rem,2vw,1.5rem)] leading-[1.5] tracking-[-0.01em]">{D.GAMING}</p>
          <div className="grid gap-3.5">
            {P.gamingVideos.map((v, i) => <Slot key={i} src={v} video label={`Gameplay clip ${i + 1}`} ratio="16 / 10" hint={`IMAGES.gamingVideos[${i}]`} />)}
          </div>
        </div>
      </Section>

      <Section id="research" title="Research">
        <div className="glass grid max-w-[820px] gap-3.5 p-[clamp(24px,4vw,44px)]">
          <p className="text-mute">Currently working on</p>
          <h3 className="text-[clamp(1.6rem,3vw,2.3rem)]">{D.RESEARCH.title}</h3>
          <p>{D.RESEARCH.p}</p>
          <Chips items={D.RESEARCH.tags} />
        </div>
      </Section>
    </>
  );
}
