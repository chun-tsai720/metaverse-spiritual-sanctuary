import Link from "next/link";
export const metadata = { title: "關於 · 隱私 · 自備金鑰" };
export default function About() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-10 leading-8">
      <Link href="/" className="text-xs opacity-70">← 返回</Link>
      <h1 className="mt-6 text-3xl font-light tracking-widest">關於本站</h1>
      <h2 className="mt-8 text-lg">自備金鑰（BYOK）</h2>
      <p className="text-sm opacity-80">本站沒有任何共用的 AI 金鑰。要使用 AI 反思解讀，請在頁面輸入你自己的 Anthropic 或 OpenAI API Key；它只存在你瀏覽器的 localStorage，隨請求轉送給服務商，伺服器不保存也不記錄。任何人 clone 本專案並部署，也只會使用他自己的金鑰與帳單。</p>
      <h2 className="mt-8 text-lg">隱私</h2>
      <p className="text-sm opacity-80">出生資料只在瀏覽器內計算；目前沒有資料庫、沒有帳號、沒有追蹤。</p>
      <h2 className="mt-8 text-lg">定位</h2>
      <p className="text-sm opacity-80">靈性解讀屬於文化探索、自我反思與娛樂，並非科學驗證的預測，也不能取代醫療、法律、心理或財務專業建議。</p>
    </main>
  );
}
