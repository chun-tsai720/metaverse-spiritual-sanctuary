// 兩套互不混用的系統：
// 1) 傳統瑪雅曆（Tzolk'in 260 日曆 + Haab' 365 日曆），採 GMT 對應常數 584283。
// 2) 現代靈性解讀「Dreamspell / 13 月亮」（1987 年 José Argüelles 提出，非古代瑪雅所有）。
export function julianDayNumber(y: number, m: number, d: number): number {
  const a = Math.floor((14 - m) / 12), yy = y + 4800 - a, mm = m + 12 * a - 3;
  return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045;
}
const GMT = 584283; // 0.0.0.0.0（亦為 4 Ahau 8 Kumk'u），GMT 對應常數
export const TZOLKIN_NAMES = ["Imix", "Ik'", "Ak'b'al", "K'an", "Chikchan", "Kimi", "Manik'", "Lamat", "Muluk", "Ok", "Chuwen", "Eb'", "B'en", "Ix", "Men", "K'ib'", "Kab'an", "Etz'nab'", "Kawak", "Ahau"];
export const HAAB_MONTHS = ["Pop", "Wo'", "Sip", "Sotz'", "Sek", "Xul", "Yaxk'in", "Mol", "Ch'en", "Yax", "Sak'", "Keh", "Mak", "K'ank'in", "Muwan", "Pax", "K'ayab'", "Kumk'u", "Wayeb'"];
const mod = (a: number, n: number) => ((a % n) + n) % n;

export function traditional(y: number, m: number, d: number) {
  const n = julianDayNumber(y, m, d) - GMT; // 距 13.0.0.0.0 的日數（可為負）
  const num = mod(n + 3, 13) + 1;
  const name = TZOLKIN_NAMES[mod(19 + n, 20)];
  const h = mod(348 + n, 365);
  return { tzolkin: { num, name }, haab: { month: HAAB_MONTHS[Math.floor(h / 20)], day: h % 20 }, longCount: n >= 0 ? longCount(n) : "（早於創世日，略）" };
}
function longCount(days: number) {
  // days 為自創世日 0.0.0.0.0（JDN 584283）起算；2012-12-21 即 13.0.0.0.0
  const k = days, bak = Math.floor(k / 144000), r1 = k % 144000;
  const kat = Math.floor(r1 / 7200), r2 = r1 % 7200, tun = Math.floor(r2 / 360), r3 = r2 % 360;
  return `${bak}.${kat}.${tun}.${Math.floor(r3 / 20)}.${r3 % 20}`;
}

// ---- Dreamspell ----
export const DS_SEALS = ["紅龍", "白風", "藍夜", "黃種子", "紅蛇", "白世界橋", "藍手", "黃星星", "紅月", "白狗", "藍猴", "黃人", "紅天行者", "白巫師", "藍鷹", "黃戰士", "紅地球", "白鏡", "藍風暴", "黃太陽"];
export const DS_TONES = ["磁性", "月亮", "電力", "自我存在", "超頻", "韻律", "共振", "銀河星系", "太陽", "行星", "光譜", "水晶", "宇宙"];
const REF = { y: 2012, m: 12, d: 21, kin: 207 }; // 2012-12-21 = Kin 207（藍水晶手）
// 計算兩日期間「不含 2/29」的天數，Dreamspell 規則：2/29 不計入。
function countDaysNoLeap(y: number, m: number, d: number) {
  let n = julianDayNumber(y, m, d);
  // 扣掉 0001-01-01 起至該日的 2/29 次數
  const leaps = (yr: number) => Math.floor(yr / 4) - Math.floor(yr / 100) + Math.floor(yr / 400);
  const upto = (m > 2 ? y : y - 1);
  return n - leaps(upto);
}
export function dreamspell(y: number, m: number, d: number) {
  if (m === 2 && d === 29) return null; // 2/29 在 Dreamspell 稱為「無時間之日」
  const diff = countDaysNoLeap(y, m, d) - countDaysNoLeap(REF.y, REF.m, REF.d);
  const kin = mod(REF.kin - 1 + diff, 260) + 1;
  return { kin, tone: DS_TONES[(kin - 1) % 13], toneNo: ((kin - 1) % 13) + 1, seal: DS_SEALS[(kin - 1) % 20], color: ["紅", "白", "藍", "黃"][((kin - 1) % 20) % 4] };
}
