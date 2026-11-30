"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { WORLDS } from "@/lib/worlds";

const Scene = dynamic(() => import("./CosmosScene"), { ssr: false });

function hasWebGL() {
  try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; }
}

export default function Cosmos() {
  const router = useRouter();
  const [hovered, setHovered] = useState<number | null>(null);
  const [mode, setMode] = useState<"pending" | "3d" | "2d">("pending");
  const [reduced, setReduced] = useState(false);
  const [lowPower, setLowPower] = useState(false);

  useEffect(() => {
    const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduced(rm);
    setLowPower((navigator.hardwareConcurrency ?? 8) <= 4 || innerWidth < 768);
    setMode(hasWebGL() && !new URLSearchParams(location.search).has("2d") ? "3d" : "2d");
  }, []);

  const active = hovered !== null ? WORLDS[hovered] : null;
  return (
    <main className="relative min-h-screen overflow-hidden" style={{ ["--accent" as string]: active?.colors[1] ?? "#d4af37" }}>
      {mode === "3d" && <div className="absolute inset-0"><Scene hovered={hovered} onHover={setHovered} onGo={(s) => router.push(`/worlds/${s}`)} reduced={reduced} lowPower={lowPower} /></div>}
      <div className="pointer-events-none relative z-10 flex min-h-screen flex-col justify-between p-6 sm:p-10">
        <header>
          <p className="text-xs tracking-[0.4em] opacity-70">METAVERSE SPIRITUAL SANCTUARY</p>
          <h1 className="mt-3 text-4xl font-light tracking-widest sm:text-6xl">元宇宙靈性<br />探索平台</h1>
          <p className="mt-4 max-w-md text-sm opacity-75">八座入口，八種觀看自我的方式。文化探索與自我反思，非科學預測。</p>
        </header>
        <nav aria-label="八大靈性世界" className="pointer-events-auto">
          <p className="mb-2 h-5 text-sm" aria-live="polite">{active ? `${active.zh} — ${active.tagline}` : mode === "3d" ? "拖曳旋轉、點擊光環進入；或使用下方清單" : ""}</p>
          <ul className="grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-4">
            {WORLDS.map((w, i) => (
              <li key={w.slug} className="bg-[#05030c]/80 backdrop-blur-sm">
                <Link href={`/worlds/${w.slug}`} onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)} onFocus={() => setHovered(i)} onBlur={() => setHovered(null)}
                  className="block p-3 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white sm:p-4">
                  <span className="text-[10px] tracking-widest opacity-60">{w.no}{w.status === "preview" ? " · 預覽" : ""}</span>
                  <span className="block text-base">{w.zh}</span>
                  <span className="block text-[11px] opacity-60">{w.en}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs opacity-60"><Link className="underline" href="/about">關於 · 隱私 · 自備金鑰說明</Link></p>
        </nav>
      </div>
    </main>
  );
}
