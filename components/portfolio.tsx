"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { LINKS } from "@/lib/data";
import CaseStudies from "./case-studies";
import Home from "./home";
import Nav from "./nav";
import Personal from "./personal";

const VIEWS = ["home", "case-studies", "personal"] as const;
type View = (typeof VIEWS)[number];
/** Navigate to a view, optionally scrolling to a section id or opening a case-study tab. */
export type Go = (view: View, anchor?: string, tab?: string) => void;

const readView = (): View => {
  const h = window.location.hash.replace("#", "");
  return (VIEWS as readonly string[]).includes(h) ? (h as View) : "home";
};

export default function Portfolio() {
  const [view, setView] = useState<View>("home");
  const [caseTab, setCaseTab] = useState("arr");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [nav, setNav] = useState(0);
  const viewRef = useRef<View>("home");
  const pending = useRef<string | null>(null);

  // Read the hash and theme after hydration so server and client markup match.
  useEffect(() => {
    const v = readView();
    viewRef.current = v;
    setView(v);
    const saved = document.documentElement.getAttribute("data-theme");
    setTheme(saved === "dark" || (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light");
    const onHash = () => {
      const next = readView();
      if (next !== viewRef.current) { viewRef.current = next; setView(next); setNav((n) => n + 1); }
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch { /* storage unavailable */ }
  };

  const go: Go = useCallback((v, anchor, tab) => {
    if (tab) setCaseTab(tab);
    pending.current = anchor ?? null;
    viewRef.current = v;
    if (window.location.hash.replace("#", "") !== v) window.location.hash = v;
    setView(v);
    setNav((n) => n + 1);
  }, []);

  useEffect(() => {
    if (nav === 0) return;
    const a = pending.current;
    pending.current = null;
    if (a) {
      requestAnimationFrame(() =>
        document.getElementById(a)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }));
    } else window.scrollTo(0, 0);
  }, [nav]);

  return (
    <>
      <Nav view={view} go={go} theme={theme} toggleTheme={toggleTheme} />
      <main>
        {view === "home" && <Home go={go} />}
        {view === "case-studies" && <CaseStudies tab={caseTab} setTab={setCaseTab} />}
        {view === "personal" && <Personal />}
      </main>
      <footer className="border-t border-line pb-[calc(26px+env(safe-area-inset-bottom,0px))] pt-[26px] text-[14.5px] text-mute">
        <div className="wrap flex flex-wrap justify-between gap-3">
          <span>© 2026 Atang Agwom</span>
          <span className="flex flex-wrap gap-[18px]">
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
          </span>
        </div>
      </footer>
    </>
  );
}
