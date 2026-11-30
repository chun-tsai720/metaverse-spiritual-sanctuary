"use client";
import { useEffect, useState } from "react";
import QRCode from "qrcode";

const PREFIX = "請以溫和、非預測的方式，根據下列『已計算好的結果』，幫我做自我反思式的解讀（不要編造數據，也不要給醫療、法律、心理或財務建議）：\n\n";

/** Encodes the calculated result + a ready-to-use prompt into a QR code, so it can be scanned and pasted into any LLM. */
export default function ResultQR({ context }: { context: string }) {
  const text = PREFIX + context;
  const [png, setPng] = useState("");
  const [err, setErr] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setErr(""); setCopied(false);
    QRCode.toDataURL(text, { errorCorrectionLevel: "L", margin: 2, width: 320, color: { dark: "#000000", light: "#ffffff" } })
      .then(setPng)
      .catch(() => { setPng(""); setErr("內容太長，無法放進單一 QR Code；請改用下方「複製」。"); });
  }, [text]);

  async function copy() { await navigator.clipboard.writeText(text); setCopied(true); }
  return (
    <section aria-labelledby="qr-h" className="mt-10 border border-white/15 p-5">
      <h2 id="qr-h" className="text-lg tracking-widest">帶走結果 · QR Code</h2>
      <p className="mt-2 text-xs opacity-70">用手機掃描，會得到「結果＋提問語」的文字，直接貼到任何 AI（ChatGPT、Claude、Gemini…）詢問即可。內容只在你的瀏覽器內產生，不經過任何伺服器。</p>
      <div className="mt-4 flex flex-wrap items-start gap-6">
        {png ? <img src={png} width={200} height={200} alt="包含解讀結果與提問語的 QR Code" className="bg-white" /> : <p role="alert" className="text-sm text-red-300">{err}</p>}
        <div className="min-w-0 flex-1 basis-60">
          <pre className="max-h-40 overflow-auto whitespace-pre-wrap border border-white/10 bg-black/30 p-3 text-xs leading-6">{text}</pre>
          <div className="mt-3 flex gap-3">
            <button onClick={copy} className="border border-[var(--accent)] px-4 py-2 text-sm text-[var(--accent)] hover:bg-[var(--accent)] hover:text-black">{copied ? "已複製 ✓" : "複製文字"}</button>
            {png && <a href={png} download="result-qr.png" className="border border-white/30 px-4 py-2 text-sm">下載 QR</a>}
          </div>
        </div>
      </div>
    </section>
  );
}
