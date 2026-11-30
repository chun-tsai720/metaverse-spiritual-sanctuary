"use client";
import { useState } from "react";
import { MAJOR_ARCANA } from "@/lib/tarot";
import { hashSeed, mulberry32, seededShuffle } from "@/lib/seed";
import Interpret from "./Interpret";

const SPREADS: Record<string, string[]> = {
  "單張": ["指引"],
  "三張（過去・現在・未來）": ["過去", "現在", "未來"],
  "五張（現況・挑戰・根源・助力・走向）": ["現況", "挑戰", "根源", "助力", "走向"],
};
export default function Tarot() {
  const [seed, setSeed] = useState(""); // 使用者輸入
  const [used, setUsed] = useState(""); // 本次實際使用
  const [drawn, setDrawn] = useState<{ i: number; rev: boolean }[]>([]);
  const [spread, setSpread] = useState("三張（過去・現在・未來）");
  const POS = SPREADS[spread];
  const [flipped, setFlipped] = useState<boolean[]>([]);

  function draw() {
    const s = seed.trim() || crypto.randomUUID().slice(0, 8); // 留空 = 每次真隨機
    setUsed(s);
    const order = seededShuffle(MAJOR_ARCANA.map((_, i) => i), s);
    const rnd = mulberry32(hashSeed(s + "|rev"));
    setDrawn(order.slice(0, POS.length).map((i) => ({ i, rev: rnd() < 0.5 })));
    setFlipped(POS.map(() => false));
  }
  const ctx = drawn.length ? `牌陣「${spread}」（Seed: ${used}）：\n` + drawn.map((d, k) => `${POS[k]}：${MAJOR_ARCANA[d.i].zh}（${MAJOR_ARCANA[d.i].en}）${d.rev ? "逆位" : "正位"}，關鍵詞：${MAJOR_ARCANA[d.i].key}`).join("\n") : "";

  return (
    <div>
      <div className="flex flex-wrap items-end gap-3">
        <label className="text-xs">牌陣
          <select value={spread} onChange={(e) => { setSpread(e.target.value); setDrawn([]); }} className="mt-1 block border border-white/20 bg-black/40 px-3 py-2 text-sm">
            {Object.keys(SPREADS).map((k) => <option key={k}>{k}</option>)}
          </select>
        </label>
        <label className="text-xs">Seed（可留空；留空＝每次隨機；填入相同 Seed 會重現同一牌陣）
          <input value={seed} onChange={(e) => setSeed(e.target.value)} className="mt-1 block w-56 border border-white/20 bg-black/40 px-3 py-2 text-sm" />
        </label>
        <button onClick={draw} className="border border-[var(--accent)] px-4 py-2 text-sm text-[var(--accent)] hover:bg-[var(--accent)] hover:text-black">洗牌並抽牌</button>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-6 md:grid-cols-5" style={{ perspective: 1000 }}>
        {drawn.map((d, k) => {
          const c = MAJOR_ARCANA[d.i];
          return (
            <button key={k} onClick={() => setFlipped((f) => f.map((v, j) => (j === k ? true : v)))} aria-label={flipped[k] ? `${POS[k]}：${c.zh}${d.rev ? "逆位" : "正位"}` : `翻開${POS[k]}之牌`}
              className="relative aspect-[2/3] transition-transform duration-700 [transform-style:preserve-3d] motion-reduce:duration-0" style={{ transform: flipped[k] ? "rotateY(180deg)" : "none" }}>
              <span className="absolute inset-0 flex items-center justify-center border border-[var(--accent)] bg-[radial-gradient(circle,#2b1650,#0b0618)] text-3xl text-[var(--accent)] [backface-visibility:hidden]">✦</span>
              <span className="absolute inset-0 flex [transform:rotateY(180deg)] flex-col items-center justify-center gap-2 border border-[var(--accent)] bg-[#120a24] p-2 text-center [backface-visibility:hidden]">
                <span className="text-[10px] opacity-60">{POS[k]}</span>
                <span className={`text-xl ${d.rev ? "rotate-180" : ""}`}>{c.zh}</span>
                <span className="text-[11px] opacity-70">{c.en}{d.rev ? " · 逆位" : ""}</span>
                <span className="text-[11px] opacity-80">{c.key}</span>
              </span>
            </button>
          );
        })}
      </div>
      {used && <p className="mt-4 text-xs opacity-60">本次 Seed：<code>{used}</code>（貼回上方欄位即可重現）</p>}
      {drawn.length > 0 && flipped.every(Boolean) && <Interpret context={ctx} />}
      <p className="mt-6 text-xs opacity-60">牌義為原創簡述，僅供自我反思；尚未使用任何受版權保護的牌面圖像。</p>
    </div>
  );
}
