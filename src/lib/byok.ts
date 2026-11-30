"use client";
// BYOK: each visitor's own AI key lives only in THEIR browser (localStorage).
// It is sent per-request to /api/interpret, which forwards it to the provider and stores nothing.
export type Provider = "anthropic" | "openai";
export type ByokConfig = { provider: Provider; apiKey: string; model: string };
const KEY = "sanctuary.byok.v1";
export const DEFAULT_MODEL: Record<Provider, string> = {
  anthropic: "claude-sonnet-5-5",
  openai: "gpt-4o-mini",
};
export function loadByok(): ByokConfig | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as ByokConfig) : null;
  } catch {
    return null;
  }
}
export function saveByok(c: ByokConfig) { localStorage.setItem(KEY, JSON.stringify(c)); }
export function clearByok() { localStorage.removeItem(KEY); }
