"use client";
import { useEffect, useState } from "react";
import ResultQR from "./ResultQR";
import { DEFAULT_MODEL, clearByok, loadByok, saveByok, type Provider } from "@/lib/byok";

export default function Interpret({ context }: { context: string }) {
  const [provider, setProvider] = useState<Provider>("anthropic");
  const [apiKey, setApiKey] = useState("");
  const [model, setModel] = useState(DEFAULT_MODEL.anthropic);
  const [text, setText] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const c = loadByok();
    if (c) { setProvider(c.provider); setApiKey(c.apiKey); setModel(c.model); }
  }, []);

  async function run() {
    setErr(""); setText(""); setBusy(true);
    saveByok({ provider, apiKey, model });
    const r = await fetch("/api/interpret", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ provider, apiKey, model, context }),
    });
    const j = await r.json().catch(() => ({}));
    setBusy(false);
    if (!r.ok) setErr(j.error ?? "失敗"); else setText(j.text);
  }

  const field = "w-full border border-white/20 bg-black/40 px-3 py-2 text-sm focus:outline-2 focus:outline-[var(--accent)]";
  return (
    <>
    <ResultQR context={context} />
    <section aria-labelledby="ai-h" className="mt-10 border border-white/15 p-5">
      <h2 id="ai-h" className="text-lg tracking-widest">AI 反思解讀（自備金鑰）</h2>
      <p className="mt-2 text-xs opacity-70">
        使用你自己的 API Key。金鑰只存在這個瀏覽器的 localStorage，本站伺服器不保存、不使用任何共用金鑰。
        AI 只根據上方已計算的結果撰寫反思，內容僅供文化探索與娛樂。
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <label className="text-xs">服務
          <select className={field} value={provider} onChange={(e) => { const p = e.target.value as Provider; setProvider(p); setModel(DEFAULT_MODEL[p]); }}>
            <option value="anthropic">Anthropic (Claude)</option>
            <option value="openai">OpenAI</option>
          </select>
        </label>
        <label className="text-xs">模型
          <input className={field} value={model} onChange={(e) => setModel(e.target.value)} />
        </label>
        <label className="text-xs">API Key
          <input className={field} type="password" autoComplete="off" value={apiKey} onChange={(e) => setApiKey(e.target.value)} placeholder="sk-..." />
        </label>
      </div>
      <div className="mt-4 flex gap-3">
        <button disabled={busy || !apiKey} onClick={run} className="border border-[var(--accent)] px-4 py-2 text-sm text-[var(--accent)] disabled:opacity-40 hover:bg-[var(--accent)] hover:text-black">
          {busy ? "解讀中…" : "產生解讀"}
        </button>
        <button onClick={() => { clearByok(); setApiKey(""); }} className="border border-white/20 px-4 py-2 text-sm">清除金鑰</button>
      </div>
      {err && <p role="alert" className="mt-3 text-sm text-red-300">{err}</p>}
      {text && <div className="mt-4 whitespace-pre-wrap text-sm leading-7">{text}</div>}
    </section>
    </>
  );
}
