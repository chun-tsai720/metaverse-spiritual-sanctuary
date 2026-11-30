# 元宇宙靈性探索平台 · Metaverse Spiritual Sanctuary

沉浸式 3D 首頁（Three.js / React Three Fiber）＋五個靈性世界入口。目前完成：**塔羅**（隨機／可重現 Seed、單張・三張・五張牌陣）與 **星盤**（以 `astronomy-engine` 真實天文曆計算行星位置）。另有**神諭卡**（原創牌組）、**生命靈數**（含可下載的個人化幾何 SVG）、**瑪雅曆**（傳統 Tzolk'in/Haab' 與現代 Dreamspell 分開計算）。八字、人類圖、奧修禪卡已移出範圍。

## 自備金鑰（BYOK）
- 伺服器**沒有**任何 AI 金鑰。每位訪客在頁面輸入自己的 Anthropic 或 OpenAI Key，只存在其瀏覽器 localStorage。
- 任何人 clone / fork 並部署到自己的 Vercel，使用的都是各自訪客的金鑰與帳單。
- AI 只負責根據「已計算好的結果」寫反思文字，不生成命盤數據。

## 開發
```bash
npm install
npm run dev      # http://localhost:3000   (加 ?2d 可預覽無 WebGL 的 2D 版)
npm run build
```

## 部署（Vercel）
Import 本 repo 即可，**不需設定環境變數**。

## 架構
`src/lib`（worlds、seed、tarot、astro 計算與 BYOK）／`src/components`（3D 場景、世界互動、Interpret）／`src/app`（路由與 `/api/interpret` 代理）。3D、計算、UI 分離。

## 待辦
上升星座與宮位；Supabase 會員與紀錄；預約與金流；中英切換；Lighthouse 測試。

靈性解讀為文化探索、自我反思與娛樂，非科學預測，不取代專業建議。
