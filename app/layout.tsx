import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree", display: "swap" });

const SITE = "https://atangagwomace.netlify.app/";
const DESCRIPTION =
  "Atang Agwom is a Customer Success Manager in SaaS and managed hosting: $240k ARR owned, churn cut from 5% to 3%, 100% retention over 8 months.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Atang Agwom | Customer Success Manager, SaaS & Managed Hosting",
  description: DESCRIPTION,
  openGraph: { title: "Atang Agwom | Customer Success Manager", description: DESCRIPTION, url: SITE, type: "website", images: ["/og-image.png"] },
  twitter: { card: "summary_large_image", images: ["/og-image.png"] },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

// Applies the saved theme before first paint, so there is no flash.
const themeScript = `try{var t=localStorage.getItem("theme");if(t)document.documentElement.setAttribute("data-theme",t)}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${figtree.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>{children}</body>
    </html>
  );
}
