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
  { slug: "oracle", no: "02", zh: "神諭卡", en: "Oracle Realm", tagline: "珍珠白光與水晶折射的直覺花園。", colors: ["#c9b6f2", "#f2c9a0"], status: "playable" },
  { slug: "numerology", no: "03", zh: "生命靈數", en: "Numerology", tagline: "神聖幾何與黃金螺旋的數字雕塑。", colors: ["#e8c25a", "#f4f1ea"], status: "playable" },
  { slug: "mayan", no: "04", zh: "靈魂解讀瑪雅曆", en: "Mayan Soul Calendar", tagline: "石刻曆法圓盤與翡翠時間之門。", colors: ["#2f8f6b", "#b87333"], status: "playable" },
  { slug: "astrology", no: "05", zh: "星盤解讀", en: "Natal Astrology", tagline: "以天文曆算出的出生行星位置。", colors: ["#1c3a8a", "#d4af37"], status: "playable" },
];

export const getWorld = (slug: string) => WORLDS.find((w) => w.slug === slug);
