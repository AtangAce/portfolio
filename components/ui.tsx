import { Fragment, type ReactNode } from "react";
import { Icons } from "./icons";

/** Text in [square brackets] renders as a highlighted placeholder to fill in (see lib/data.ts). */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[[^\]]+\])/g).map((s, i) =>
        /^\[[^\]]+\]$/.test(s) ? <span className="ph" key={i} title="Placeholder: replace in lib/data.ts">{s}</span> : <Fragment key={i}>{s}</Fragment>,
      )}
    </>
  );
}

interface SlotProps { src?: string; label: string; ratio?: string; video?: boolean; hint?: string; className?: string }

/** Image or video slot. Empty `src` shows a labelled placeholder; fill it in lib/data.ts (IMAGES). */
export function Slot({ src, label, ratio = "4 / 3", video = false, hint, className = "" }: SlotProps) {
  const style = { aspectRatio: ratio };
  if (src) {
    return video
      ? <video className={`slot ${className}`} style={style} src={src} controls playsInline preload="metadata" aria-label={label} />
      // eslint-disable-next-line @next/next/no-img-element
      : <img className={`slot ${className}`} style={style} src={src} alt={label} loading="lazy" />;
  }
  return (
    <div className={`slot slot-empty ${className}`} style={style} role="img" aria-label={`${label} (placeholder)`}>
      {video ? Icons.play : Icons.img}
      <b className="text-sm text-ink2 [overflow-wrap:anywhere]">{label}</b>
      <small className="text-xs [overflow-wrap:anywhere]">{hint ?? "Image placeholder"}</small>
    </div>
  );
}

export function Section({ id, title, kicker, className = "", children }: { id?: string; title?: string; kicker?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`scroll-mt-[72px] py-[clamp(56px,9vw,112px)] ${className}`}>
      <div className="wrap">
        {(title || kicker) && (
          <header className="mb-[clamp(28px,4vw,48px)] grid max-w-[720px] gap-3.5">
            {title && <h2 className="text-[clamp(2rem,4.4vw,3.2rem)] font-bold">{title}</h2>}
            {kicker && <p className="text-lg text-mute">{kicker}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}

export function Chips({ items, tight = false, className = "" }: { items: string[]; tight?: boolean; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((c) => <li key={c} className={`chip ${tight ? "chip-tight" : ""}`}>{c}</li>)}
    </ul>
  );
}

export function PageHead({ title, children }: { title: string; children: ReactNode }) {
  return (
    <header className="mb-[clamp(28px,4vw,48px)] grid max-w-[720px] gap-3.5">
      <h1 className="text-[clamp(2.6rem,7vw,5rem)] font-bold">{title}</h1>
      <p className="text-lg text-mute">{children}</p>
    </header>
  );
}

export function Quote({ q, className = "" }: { q: [string, string]; className?: string }) {
  return (
    <blockquote className={`m-0 grid gap-3 border-l-[3px] border-accent pl-[22px] ${className}`}>
      <p className="font-display text-[clamp(1.3rem,2.4vw,1.8rem)] leading-[1.25] tracking-[-0.015em]">{q[0]}</p>
      <cite className="text-sm not-italic text-mute">{q[1]}</cite>
    </blockquote>
  );
}
