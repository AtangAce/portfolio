import type { ReactElement } from "react";

const base = { "aria-hidden": true, fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const Icons: Record<string, ReactElement> = {
  arrow: <svg width="16" height="16" viewBox="0 0 16 16" {...base} strokeWidth={1.6}><path d="M3 8h9m0 0L8.5 4.5M12 8l-3.5 3.5" /></svg>,
  ext: <svg width="13" height="13" viewBox="0 0 16 16" {...base} strokeWidth={1.6}><path d="M6 3H3v10h10v-3M9 3h4v4M13 3L7.5 8.5" /></svg>,
  moon: <svg width="18" height="18" viewBox="0 0 20 20" {...base} strokeWidth={1.6}><path d="M16.5 12.2A7 7 0 1 1 7.8 3.5a5.5 5.5 0 0 0 8.7 8.7z" /></svg>,
  sun: <svg width="18" height="18" viewBox="0 0 20 20" {...base} strokeWidth={1.6}><circle cx="10" cy="10" r="3.6" /><path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.3 4.3l1.4 1.4M14.3 14.3l1.4 1.4M4.3 15.7l1.4-1.4M14.3 5.7l1.4-1.4" /></svg>,
  menu: <svg width="20" height="20" viewBox="0 0 20 20" {...base} strokeWidth={1.7}><path d="M3 6h14M3 10h14M3 14h14" /></svg>,
  close: <svg width="20" height="20" viewBox="0 0 20 20" {...base} strokeWidth={1.7}><path d="M5 5l10 10M15 5L5 15" /></svg>,
  chevron: <svg width="10" height="10" viewBox="0 0 10 10" {...base} strokeWidth={1.5}><path d="M2 3.5l3 3 3-3" /></svg>,
  img: <svg width="26" height="26" viewBox="0 0 24 24" {...base} strokeWidth={1.5}><rect x="3" y="4" width="18" height="16" rx="3" /><circle cx="9" cy="10" r="1.8" /><path d="M4 17l5-4.5 4 3.5 3-2.5 4 3.5" /></svg>,
  play: <svg width="26" height="26" viewBox="0 0 24 24" {...base} strokeWidth={1.5}><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M10 9l5 3-5 3z" fill="currentColor" /></svg>,
  copy: <svg width="15" height="15" viewBox="0 0 16 16" {...base} strokeWidth={1.5}><rect x="5" y="5" width="8" height="8" rx="2" /><path d="M3 10V4a1 1 0 0 1 1-1h6" /></svg>,
  check: <svg width="15" height="15" viewBox="0 0 16 16" {...base} strokeWidth={1.8}><path d="M3 8.5l3.2 3L13 4.5" /></svg>,
};
