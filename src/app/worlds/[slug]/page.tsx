import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { WORLDS, getWorld } from "@/lib/worlds";
import Tarot from "@/components/Tarot";
import Astrology from "@/components/Astrology";
import Oracle from "@/components/Oracle";
import Numerology from "@/components/Numerology";
import Mayan from "@/components/Mayan";

export function generateStaticParams() { return WORLDS.map((w) => ({ slug: w.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const w = getWorld((await params).slug);
  return w ? { title: `${w.zh} · ${w.en}`, description: w.tagline } : {};
}

export default async function WorldPage({ params }: { params: Promise<{ slug: string }> }) {
  const w = getWorld((await params).slug);
  if (!w) notFound();
  return (
    <main className="mx-auto max-w-4xl px-6 py-10" style={{ ["--accent" as string]: w.colors[1], background: `radial-gradient(ellipse at top, ${w.colors[0]}55, transparent 60%)` }}>
      <Link href="/" className="text-xs tracking-widest opacity-70 hover:opacity-100">← 返回中央宇宙</Link>
      <p className="mt-8 text-xs tracking-[0.4em] opacity-60">WORLD {w.no}</p>
      <h1 className="mt-2 text-4xl font-light tracking-widest">{w.zh}</h1>
      <p className="text-sm opacity-60">{w.en}</p>
      <p className="mt-4 opacity-80">{w.tagline}</p>
      <div className="mt-10">
        {w.slug === "tarot" ? <Tarot /> : w.slug === "astrology" ? <Astrology /> : w.slug === "oracle" ? <Oracle /> : w.slug === "numerology" ? <Numerology /> : w.slug === "mayan" ? <Mayan /> : (
          <div className="border border-white/15 p-6 text-sm leading-7">
            <p className="text-[var(--accent)]">預覽中 · Coming soon</p>
            <p className="mt-2 opacity-80">這個世界的互動體驗與計算引擎尚未完成。依規劃，將使用經驗證的演算法計算，AI 僅負責反思文字，不會顯示模擬結果冒充真實計算。</p>
          </div>
        )}
      </div>
    </main>
  );
}
