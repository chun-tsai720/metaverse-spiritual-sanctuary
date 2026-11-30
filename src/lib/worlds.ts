export type World = {
  slug: string;
  no: string;
  zh: string;
  en: string;
  tagline: string;
  colors: [string, string]; // primary, accent
  status: "playable" | "preview";
};

export const WORLDS: World[] = [
  { slug: "tarot", no: "01", zh: "元宇宙塔羅", en: "Astral Tarot", tagline: "黑曜石祭壇上的 22 張大阿爾克那。", colors: ["#6b3fa0", "#d4af37"], status: "playable" },
  { slug: "bazi", no: "02", zh: "八字", en: "Four Pillars of Destiny", tagline: "墨色與硃砂之間的五行流動。", colors: ["#b3261e", "#1c1c1c"], status: "preview" },
  { slug: "oracle", no: "03", zh: "神諭卡", en: "Oracle Realm", tagline: "珍珠白光與水晶折射的直覺花園。", colors: ["#c9b6f2", "#f2c9a0"], status: "preview" },
  { slug: "human-design", no: "04", zh: "人類圖", en: "Human Design", tagline: "全像投影般的能量中心與通道。", colors: ["#0aa5c0", "#12307a"], status: "preview" },
  { slug: "numerology", no: "05", zh: "生命靈數", en: "Numerology", tagline: "神聖幾何與黃金螺旋的數字雕塑。", colors: ["#e8c25a", "#f4f1ea"], status: "preview" },
  { slug: "osho-zen", no: "06", zh: "奧修禪卡", en: "Osho Zen", tagline: "石、水、霧，與一次緩慢的呼吸。", colors: ["#7d8f69", "#d9d3c4"], status: "preview" },
  { slug: "mayan", no: "07", zh: "靈魂解讀瑪雅曆", en: "Mayan Soul Calendar", tagline: "石刻曆法圓盤與翡翠時間之門。", colors: ["#2f8f6b", "#b87333"], status: "preview" },
  { slug: "astrology", no: "08", zh: "星盤解讀", en: "Natal Astrology", tagline: "以天文曆算出的出生行星位置。", colors: ["#1c3a8a", "#d4af37"], status: "playable" },
];

export const getWorld = (slug: string) => WORLDS.find((w) => w.slug === slug);
