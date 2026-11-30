"use client";
import { useState } from "react";
import { birthdayNumber, geometrySvg, lifePath, MEANING } from "@/lib/numerology";
import Interpret from "./Interpret";

export default function Numerology() {
  const [date, setDate] = useState("1990-01-01");
  const [res, setRes] = useState<{ lp: number; bd: number; svg: string; d: string } | null>(null);
  function calc() {
    const [y, m, d] = date.split("-").map(Number);
    setRes({ lp: lifePath(y, m, d), bd: birthdayNumber(d), svg: geometrySvg(y, m, d), d: date });
  }
  function download() {
    if (!res) return;
    const url = URL.createObjectURL(new Blob([res.svg], { type: "image/svg+xml" }));
    Object.assign(document.createElement("a"), { href: url, download: `numerology-${res.d}.svg` }).click();
    URL.revokeObjectURL(url);
  }
  const ctx = res ? `生命靈數：${res.lp}（${MEANING[res.lp][0]}）；生日數：${res.bd}（${MEANING[res.bd][0]}）。計算法：年、月、日各自化約後相加，11/22/33 保留為大師數。` : "";
  return (
    <div>
      <div className="flex flex-wrap items-end gap-3">
        <label className="text-xs">出生日期<input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-1 block border border-white/20 bg-black/40 px-3 py-2 text-sm" /></label>
        <button onClick={calc} className="border border-[var(--accent)] px-4 py-2 text-sm text-[var(--accent)] hover:bg-[var(--accent)] hover:text-black">計算</button>
      </div>
      <p className="mt-2 text-xs opacity-60">日期只在你的瀏覽器內計算。同一個生日永遠產生同一件幾何作品。</p>
      {res && (
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div dangerouslySetInnerHTML={{ __html: res.svg }} role="img" aria-label="個人化幾何作品" className="max-w-sm border border-white/15" />
          <div className="text-sm leading-7">
            <p className="text-5xl text-[var(--accent)]">{res.lp}</p>
            <p className="mt-1 text-lg">生命靈數 · {MEANING[res.lp][0]}</p>
            <p className="opacity-80">{MEANING[res.lp][1]}</p>
            <p className="mt-4">生日數 {res.bd} · {MEANING[res.bd][0]}</p>
            <p className="opacity-80">{MEANING[res.bd][1]}</p>
            <button onClick={download} className="mt-4 border border-white/30 px-4 py-2 text-xs">下載 SVG</button>
          </div>
        </div>
      )}
      {res && <Interpret context={ctx} />}
    </div>
  );
}
