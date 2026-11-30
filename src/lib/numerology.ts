export function reduce(n: number): number {
  while (n > 9 && n !== 11 && n !== 22 && n !== 33) n = String(n).split("").reduce((s, c) => s + Number(c), 0);
  return n;
}
const sumDigits = (n: number) => String(n).split("").reduce((s, c) => s + Number(c), 0);
export function lifePath(y: number, m: number, d: number) { return reduce(reduce(sumDigits(y)) + reduce(m) + reduce(d)); }
export const birthdayNumber = (d: number) => reduce(d);
export const MEANING: Record<number, [string, string]> = {
  1: ["開創者", "獨立、主動、願意先走第一步；課題是傾聽他人。"],
  2: ["協調者", "敏感、合作、重視關係；課題是別為了和諧而壓抑自己。"],
  3: ["表達者", "創意、樂觀、善於溝通；課題是把靈感收斂成成果。"],
  4: ["建構者", "踏實、有條理、可靠；課題是保留彈性。"],
  5: ["探索者", "好奇、自由、喜歡變化；課題是承諾與持續。"],
  6: ["照顧者", "責任、關愛、重視家與美；課題是也照顧自己。"],
  7: ["思考者", "分析、內省、追求意義；課題是信任並與人連結。"],
  8: ["實踐者", "目標導向、組織力、重視成就；課題是權力與價值的平衡。"],
  9: ["整合者", "同理、理想、放眼群體；課題是學會放下。"],
  11: ["啟發者（大師數）", "直覺強、感受細緻，常帶來啟發；課題是穩住神經與日常。"],
  22: ["大建築師（大師數）", "把大願景落地的潛力；課題是承受壓力與耐心。"],
  33: ["大師導師（大師數）", "以關懷服務他人；課題是界線與自我照顧。"],
};
export function mulberryFromString(s: string) {
  let h = 2166136261;
  for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return () => { h |= 0; h = (h + 0x6d2b79f5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
/** 以生日產生可重現的玫瑰曲線 SVG 路徑（生命靈數決定花瓣數）。 */
export function geometrySvg(y: number, m: number, d: number): string {
  const lp = lifePath(y, m, d), rnd = mulberryFromString(`${y}-${m}-${d}`);
  const layers = 5 + Math.floor(rnd() * 4);
  let paths = "";
  for (let L = 0; L < layers; L++) {
    const k = (lp % 9 || 9) + L * 0.5 * (1 + Math.floor(rnd() * 2)), rot = rnd() * Math.PI * 2, R = 150 - L * 14;
    const pts: string[] = [];
    for (let i = 0; i <= 720; i++) {
      const t = (i / 720) * Math.PI * 2 * 2, r = R * Math.cos(k * t);
      pts.push(`${(170 + r * Math.cos(t + rot)).toFixed(1)},${(170 + r * Math.sin(t + rot)).toFixed(1)}`);
    }
    paths += `<polyline points="${pts.join(" ")}" fill="none" stroke="hsl(${42 + L * 3} 70% ${80 - L * 6}%)" stroke-width=".7" opacity="${(1 - L * 0.08).toFixed(2)}"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 340"><rect width="340" height="340" fill="#0a0a0a"/>${paths}</svg>`;
}
