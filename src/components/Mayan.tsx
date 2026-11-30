"use client";
import { useState } from "react";
import { dreamspell, traditional } from "@/lib/mayan";
import Interpret from "./Interpret";

export default function Mayan() {
  const [tab, setTab] = useState<"trad" | "dream">("trad");
  const [date, setDate] = useState("1990-01-01");
  const [out, setOut] = useState<{ t: ReturnType<typeof traditional>; ds: ReturnType<typeof dreamspell> } | null>(null);
  function calc() { const [y, m, d] = date.split("-").map(Number); setOut({ t: traditional(y, m, d), ds: dreamspell(y, m, d) }); }
  const tabCls = (on: boolean) => `px-4 py-2 text-sm border-b-2 ${on ? "border-[var(--accent)] text-[var(--accent)]" : "border-transparent opacity-60"}`;
  const ctx = !out ? "" : tab === "trad"
    ? `傳統瑪雅曆（GMT 584283）：Tzolk'in ${out.t.tzolkin.num} ${out.t.tzolkin.name}；Haab' ${out.t.haab.day} ${out.t.haab.month}；長紀數 ${out.t.longCount}。這是曆法位置，並非現代靈性系統。`
    : out.ds ? `現代 Dreamspell（Argüelles 1987，非古代瑪雅）：Kin ${out.ds.kin}，${out.ds.color}${out.ds.tone}${out.ds.seal.replace(/^./, "")}（調性 ${out.ds.toneNo}）。` : "";
  return (
    <div>
      <div role="tablist" className="flex border-b border-white/15">
        <button role="tab" aria-selected={tab === "trad"} className={tabCls(tab === "trad")} onClick={() => setTab("trad")}>傳統瑪雅曆</button>
        <button role="tab" aria-selected={tab === "dream"} className={tabCls(tab === "dream")} onClick={() => setTab("dream")}>現代靈性解讀（Dreamspell）</button>
      </div>
      <p className="mt-4 text-xs leading-6 opacity-70">
        {tab === "trad" ? "古代瑪雅人使用的曆法：260 日的 Tzolk'in、365 日的 Haab'，以及長紀數。這裡只顯示曆法位置，不含性格解讀。採 GMT 對應常數（584283）。"
          : "1987 年由 José Argüelles 提出的現代系統，使用 13 調性 × 20 圖騰共 260 個 Kin，並跳過 2/29。它不是古代瑪雅的做法，與左邊的傳統曆法計算規則不同。"}
      </p>
      <div className="mt-4 flex items-end gap-3">
        <label className="text-xs">西曆出生日期<input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-1 block border border-white/20 bg-black/40 px-3 py-2 text-sm" /></label>
        <button onClick={calc} className="border border-[var(--accent)] px-4 py-2 text-sm text-[var(--accent)] hover:bg-[var(--accent)] hover:text-black">轉換</button>
      </div>
      {out && tab === "trad" && (
        <dl className="mt-6 grid max-w-md grid-cols-2 gap-y-2 text-sm">
          <dt className="opacity-60">Tzolk'in</dt><dd>{out.t.tzolkin.num} {out.t.tzolkin.name}</dd>
          <dt className="opacity-60">Haab'</dt><dd>{out.t.haab.day} {out.t.haab.month}</dd>
          <dt className="opacity-60">長紀數</dt><dd>{out.t.longCount}</dd>
        </dl>
      )}
      {out && tab === "dream" && (out.ds ? (
        <div className="mt-6 text-sm leading-7">
          <p className="text-5xl text-[var(--accent)]">Kin {out.ds.kin}</p>
          <p className="mt-2 text-lg">{out.ds.color}・{out.ds.tone}的{out.ds.seal.slice(1)}（調性 {out.ds.toneNo}）</p>
        </div>
      ) : <p className="mt-6 text-sm">2/29 在 Dreamspell 稱為「無時間之日」，沒有對應的 Kin。</p>)}
      {out && ctx && <Interpret context={ctx} />}
    </div>
  );
}
