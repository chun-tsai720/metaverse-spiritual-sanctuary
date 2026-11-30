"use client";
import { useState } from "react";
import { ORACLE } from "@/lib/oracle";
import { seededShuffle } from "@/lib/seed";
import Interpret from "./Interpret";
import Card3D from "./Card3D";

export default function Oracle() {
  const [seed, setSeed] = useState("");
  const [used, setUsed] = useState("");
  const [n, setN] = useState(1);
  const [cards, setCards] = useState<number[]>([]);
  const [open, setOpen] = useState<boolean[]>([]);
  function draw() {
    const s = seed.trim() || crypto.randomUUID().slice(0, 8);
    setUsed(s);
    setCards(seededShuffle(ORACLE.map((_, i) => i), s).slice(0, n));
    setOpen(Array(n).fill(false));
  }
  const ctx = cards.length ? `神諭卡（原創牌組，Seed: ${used}）：\n` + cards.map((i) => `${ORACLE[i].zh}（${ORACLE[i].en}）：${ORACLE[i].msg}`).join("\n") : "";
  const f = "mt-1 block border border-white/20 bg-black/40 px-3 py-2 text-sm";
  return (
    <div>
      <p className="text-sm opacity-70">先安靜一口氣，帶著一個問題或不帶問題，然後抽牌。</p>
      <div className="mt-4 flex flex-wrap items-end gap-3">
        <label className="text-xs">張數<select value={n} onChange={(e) => { setN(Number(e.target.value)); setCards([]); }} className={f}><option value={1}>1 張</option><option value={3}>3 張</option></select></label>
        <label className="text-xs">Seed（留空＝隨機）<input value={seed} onChange={(e) => setSeed(e.target.value)} className={`${f} w-48`} /></label>
        <button onClick={draw} className="border border-[var(--accent)] px-4 py-2 text-sm text-[var(--accent)] hover:bg-[var(--accent)] hover:text-black">抽牌</button>
      </div>
      <div className="card-stage relative mt-8">
        <div className="card-floor pointer-events-none absolute inset-x-0 bottom-0 h-1/2" />
        <div className={`relative mx-auto grid gap-6 sm:gap-10 ${n === 1 ? "max-w-[240px] grid-cols-1" : "max-w-3xl grid-cols-3"}`} style={{ transformStyle: "preserve-3d" }}>
          {cards.map((i, k) => (
            <Card3D key={`${used}-${k}`} index={k} flipped={open[k]} label={open[k] ? ORACLE[i].zh : "翻開這張牌"}
              onClick={() => setOpen((o) => o.map((v, j) => (j === k ? true : v)))}
              back={<span className="flex h-full items-center justify-center bg-[conic-gradient(from_40deg,#c9b6f2,#f2c9a0,#f4f1ea,#c9b6f2)] text-4xl text-black/60">❋</span>}
              front={<span className="flex h-full flex-col items-center justify-center bg-[#15101f] p-3 text-center">
                <span className="text-2xl">{ORACLE[i].zh}</span><span className="text-[11px] opacity-60">{ORACLE[i].en}</span>
                <span className="mt-3 text-xs leading-6 opacity-90">{ORACLE[i].msg}</span></span>} />
          ))}
        </div>
      </div>
      {used && <p className="mt-4 text-xs opacity-60">本次 Seed：<code>{used}</code></p>}
      {cards.length > 0 && open.every(Boolean) && <Interpret context={ctx} />}
      <p className="mt-6 text-xs opacity-60">本牌組文字為原創，僅供自我反思。</p>
    </div>
  );
}
