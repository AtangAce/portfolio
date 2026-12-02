"use client";

import { useEffect, useRef, useState } from "react";
import { CASES, LINKS } from "@/lib/data";
import { Icons } from "./icons";
import type { Go } from "./portfolio";

interface MenuDef { id: string; label: string; active?: boolean; items: [string, () => void][] }

export default function Nav({ view, go, theme, toggleTheme }: { view: string; go: Go; theme: string; toggleTheme: () => void }) {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const away = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(null); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    document.addEventListener("mousedown", away);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", away); document.removeEventListener("keydown", esc); };
  }, []);

  const pick = (fn: () => void) => () => { setOpen(null); setMobile(false); fn(); };

  const menus: MenuDef[] = [
    { id: "exp", label: "Experience", items: [["Experience", () => go("home", "experience")], ["Certifications", () => go("home", "certifications")], ["Resume", () => go("home", "resume")]] },
    { id: "cases", label: "Case studies", active: view === "case-studies", items: [...CASES.map((c): [string, () => void] => [c.tab, () => go("case-studies", undefined, c.id)]), ["Website rebuilds", () => go("case-studies", undefined, "rebuilds")]] },
  ];

  const lnk = "inline-flex items-center gap-1.5 rounded-full px-[13px] py-2 text-[15px] font-medium text-ink2 hover:bg-accent-soft hover:text-accent";

  return (
    <header ref={ref} className="sticky top-[env(safe-area-inset-top,0px)] z-50 border-b border-glass-line bg-glass backdrop-blur-[14px]">
      <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-4 py-3 pl-[max(20px,env(safe-area-inset-left,0px))] pr-[max(20px,env(safe-area-inset-right,0px))]">
        <a href="#home" onClick={(e) => { e.preventDefault(); go("home"); }} className="flex items-center gap-2.5 font-display text-lg font-bold tracking-[-0.01em] no-underline">
          <span aria-hidden="true" className="grid size-[30px] place-items-center rounded-[9px] bg-accent text-base text-accent-ink">A</span>
          <span className="max-[600px]:text-base">Atang Agwom</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          <button className={lnk} onClick={() => go("home", "about")}>About</button>
          <button className={lnk} onClick={() => go("home", "playbook")}>Work</button>
          {menus.map((m) => (
            <div className="relative" key={m.id}>
              <button className={`${lnk} ${m.active ? "!font-bold !text-accent" : ""}`} aria-expanded={open === m.id} aria-haspopup="menu" onClick={() => setOpen(open === m.id ? null : m.id)}>
                {m.label}{Icons.chevron}
              </button>
              {open === m.id && (
                <div role="menu" className="absolute left-0 top-[calc(100%+8px)] flex min-w-[210px] flex-col rounded-2xl border border-line bg-surface p-1.5 shadow-soft">
                  {m.items.map(([t, fn]) => (
                    <button role="menuitem" key={t} onClick={pick(fn)} className="whitespace-nowrap rounded-[10px] px-3.5 py-2.5 text-left text-[15px] hover:bg-accent-soft hover:text-accent">{t}</button>
                  ))}
                </div>
              )}
            </div>
          ))}
          <button className={`${lnk} ${view === "personal" ? "!font-bold !text-accent" : ""}`} onClick={() => go("personal")}>Personal</button>
        </nav>

        <div className="flex items-center gap-2.5">
          <button className="icon-btn" onClick={toggleTheme} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>{theme === "dark" ? Icons.sun : Icons.moon}</button>
          <a className="btn btn-sm btn-primary hidden lg:inline-flex" href={LINKS.calendly} target="_blank" rel="noreferrer">Book a call</a>
          <button className="icon-btn lg:hidden" onClick={() => setMobile(!mobile)} aria-label="Menu" aria-expanded={mobile}>{mobile ? Icons.close : Icons.menu}</button>
        </div>
      </div>

      {mobile && (
        <div className="flex max-h-[calc(100dvh-64px)] flex-col gap-0.5 overflow-auto border-t border-glass-line pb-[18px] pl-[max(20px,env(safe-area-inset-left,0px))] pr-[max(20px,env(safe-area-inset-right,0px))] pt-2 lg:hidden">
          <button className="py-3 text-left text-[17px] font-medium" onClick={pick(() => go("home", "about"))}>About</button>
          <button className="py-3 text-left text-[17px] font-medium" onClick={pick(() => go("home", "playbook"))}>Work</button>
          {menus.map((m) => (
            <div key={m.id} className="my-1 flex flex-col border-y border-line py-2">
              <span className="p-1 text-[13px] text-mute">{m.label}</span>
              {m.items.map(([t, fn]) => <button key={t} className="py-[9px] pl-4 text-left text-base" onClick={pick(fn)}>{t}</button>)}
            </div>
          ))}
          <button className="py-3 text-left text-[17px] font-medium" onClick={pick(() => go("personal"))}>Personal</button>
          <a className="btn btn-primary mt-2.5 justify-center" href={LINKS.calendly} target="_blank" rel="noreferrer">Book a call</a>
        </div>
      )}
    </header>
  );
}
