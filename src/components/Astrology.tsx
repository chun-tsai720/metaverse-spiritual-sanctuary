"use client";
import { useState } from "react";
import { SIGNS, SIGN_GLYPH, computePlanets, type PlanetPos } from "@/lib/astro";
import Interpret from "./Interpret";

export default function Astrology() {
  const [dt, setDt] = useState("1990-01-01T12:00");
  const [tz, setTz] = useState(8);
  const [planets, setPlanets] = useState<PlanetPos[]>([]);

  function calc() {
    const [d, t] = dt.split("T");
    const [y, m, day] = d.split("-").map(Number);
    const [hh, mm] = t.split(":").map(Number);
    const utc = new Date(Date.UTC(y, m - 1, day, hh, mm) - tz * 3600_000);
    setPlanets(computePlanets(utc));
  }
  const R = 150;
  const pt = (lon: number, r: number) => { const a = ((180 - lon) * Math.PI) / 180; return [170 + r * Math.cos(a), 170 - r * Math.sin(a)]; };
  const ctx = planets.length ? "出生行星位置（回歸黃道，天文曆計算；未計算上升與宮位）：\n" + planets.map((p) => `${p.zh} ${SIGNS[p.sign]}座 ${p.deg.toFixed(1)}°`).join("\n") : "";
  const input = "mt-1 block border border-white/20 bg-black/40 px-3 py-2 text-sm";
  return (
    <div>
      <div className="flex flex-wrap items-end gap-3">
        <label className="text-xs">出生日期與時間（當地時間）<input type="datetime-local" value={dt} onChange={(e) => setDt(e.target.value)} className={input} /></label>
        <label className="text-xs">UTC 時差（台灣 = 8）<input type="number" step="0.5" value={tz} onChange={(e) => setTz(Number(e.target.value))} className={`${input} w-28`} /></label>
        <button onClick={calc} className="border border-[var(--accent)] px-4 py-2 text-sm text-[var(--accent)] hover:bg-[var(--accent)] hover:text-black">計算行星位置</button>
      </div>
      <p className="mt-2 text-xs opacity-60">出生資料只在你的瀏覽器內計算，不會上傳。上升星座與宮位需要出生地點，將於後續版本加入。</p>
      {planets.length > 0 && (
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <svg viewBox="0 0 340 340" role="img" aria-label="出生行星星盤圖" className="w-full max-w-sm">
            <circle cx="170" cy="170" r={R} fill="none" stroke="#d4af37" opacity=".6" />
            <circle cx="170" cy="170" r={R - 28} fill="none" stroke="#d4af37" opacity=".3" />
            {SIGNS.map((_, i) => { const [x1, y1] = pt(i * 30, R - 28); const [x2, y2] = pt(i * 30, R); const [gx, gy] = pt(i * 30 + 15, R - 14); return (<g key={i}><line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#d4af37" opacity=".5" /><text x={gx} y={gy} fill="#d4af37" fontSize="12" textAnchor="middle" dominantBaseline="middle">{SIGN_GLYPH[i]}</text></g>); })}
            {planets.map((p) => { const [x, y] = pt(p.lon, R - 60); return (<g key={p.en}><circle cx={x} cy={y} r="3" fill="#9ec1ff" /><text x={x} y={y - 7} fill="#fff" fontSize="9" textAnchor="middle">{p.zh}</text></g>); })}
          </svg>
          <table className="w-full text-sm"><tbody>{planets.map((p) => (<tr key={p.en} className="border-b border-white/10"><th className="py-1 text-left font-normal">{p.zh}</th><td>{SIGN_GLYPH[p.sign]} {SIGNS[p.sign]}座</td><td className="text-right opacity-70">{p.deg.toFixed(1)}°</td></tr>))}</tbody></table>
        </div>
      )}
      {planets.length > 0 && <Interpret context={ctx} />}
    </div>
  );
}
