// BYOK proxy: uses the key supplied BY THE CALLER. No server-side key exists,
// so a clone of this repo always runs on the cloner's/visitor's own credentials.
const SYSTEM =
  "你是一位溫和的自我反思引導者。以下是『已經由程式計算好』的結果，請只根據這些資料，用繁體中文寫出結構化的反思內容（3 段以內）。" +
  "不要自行編造任何命盤或牌義數據，不要做預測、醫療、法律、心理或財務建議。結尾提醒：此為文化探索與自我反思，僅供娛樂參考。";

export async function POST(req: Request) {
  let body: { provider?: string; apiKey?: string; model?: string; context?: string };
  try { body = await req.json(); } catch { return Response.json({ error: "Invalid JSON" }, { status: 400 }); }
  const { provider, apiKey, model, context } = body;
  if (!apiKey || !model || !context || (provider !== "anthropic" && provider !== "openai")) {
    return Response.json({ error: "缺少 provider / apiKey / model / context" }, { status: 400 });
  }
  if (context.length > 6000) return Response.json({ error: "context 過長" }, { status: 413 });

  try {
    if (provider === "anthropic") {
      const r = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "x-api-key": apiKey, "anthropic-version": "2023-06-01", "content-type": "application/json" },
        body: JSON.stringify({ model, max_tokens: 900, system: SYSTEM, messages: [{ role: "user", content: context }] }),
      });
      const j = await r.json();
      if (!r.ok) return Response.json({ error: j?.error?.message ?? "Anthropic error" }, { status: r.status });
      return Response.json({ text: (j.content ?? []).map((c: { text?: string }) => c.text ?? "").join("") });
    }
    const r = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
      body: JSON.stringify({ model, messages: [{ role: "system", content: SYSTEM }, { role: "user", content: context }] }),
    });
    const j = await r.json();
    if (!r.ok) return Response.json({ error: j?.error?.message ?? "OpenAI error" }, { status: r.status });
    return Response.json({ text: j.choices?.[0]?.message?.content ?? "" });
  } catch {
    return Response.json({ error: "無法連線到 AI 服務" }, { status: 502 });
  }
}
