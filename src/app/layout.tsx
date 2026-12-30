import type { Metadata } from "next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sreejith K | Full Stack Software Engineer — Abu Dhabi, UAE",
  description:
    "Full Stack Software Engineer with 3+ years of experience in React.js, Next.js, Node.js, TypeScript, and AWS. Based in Abu Dhabi, UAE (Immediate Joiner).",
  keywords: [
    "Sreejith K",
    "Full Stack Software Engineer",
    "Next.js Developer UAE",
    "React Developer Abu Dhabi",
    "Node.js",
    "TypeScript",
    "AWS",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased bg-slate-950 text-slate-100 selection:bg-emerald-500/30 selection:text-emerald-200">
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
