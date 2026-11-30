import * as Astronomy from "astronomy-engine";

export const SIGNS = ["牡羊", "金牛", "雙子", "巨蟹", "獅子", "處女", "天秤", "天蠍", "射手", "摩羯", "水瓶", "雙魚"];
export const SIGN_GLYPH = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];
const BODIES: [string, string, Astronomy.Body][] = [
  ["Sun", "太陽", Astronomy.Body.Sun],
  ["Moon", "月亮", Astronomy.Body.Moon],
  ["Mercury", "水星", Astronomy.Body.Mercury],
  ["Venus", "金星", Astronomy.Body.Venus],
  ["Mars", "火星", Astronomy.Body.Mars],
  ["Jupiter", "木星", Astronomy.Body.Jupiter],
  ["Saturn", "土星", Astronomy.Body.Saturn],
  ["Uranus", "天王星", Astronomy.Body.Uranus],
  ["Neptune", "海王星", Astronomy.Body.Neptune],
  ["Pluto", "冥王星", Astronomy.Body.Pluto],
];

export type PlanetPos = { en: string; zh: string; lon: number; sign: number; deg: number };

/** Geocentric ecliptic longitudes (tropical, of date) computed with astronomy-engine. Input is a UTC instant. */
export function computePlanets(utc: Date): PlanetPos[] {
  const t = Astronomy.MakeTime(utc);
  return BODIES.map(([en, zh, body]) => {
    const vec = Astronomy.GeoVector(body, t, true);
    const ecl = Astronomy.Ecliptic(vec);
    const lon = ((ecl.elon % 360) + 360) % 360;
    return { en, zh, lon, sign: Math.floor(lon / 30), deg: lon % 30 };
  });
}
