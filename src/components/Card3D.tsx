"use client";
import { useRef, type ReactNode } from "react";

/** A card lifted out of the deck and floating in front of the viewer. Tilts toward the pointer; flips on click. */
export default function Card3D({ front, back, flipped, onClick, label, index = 0 }: { front: ReactNode; back: ReactNode; flipped: boolean; onClick?: () => void; label: string; index?: number }) {
  const ref = useRef<HTMLButtonElement>(null);
  const move = (e: React.PointerEvent) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 24}deg`);
    el.style.setProperty("--rx", `${-((e.clientY - r.top) / r.height - 0.5) * 24}deg`);
  };
  const leave = () => { ref.current?.style.setProperty("--rx", "0deg"); ref.current?.style.setProperty("--ry", "0deg"); };
  return (
    <div className="card-enter" style={{ animationDelay: `${index * 140}ms` }}>
      <button ref={ref} onClick={onClick} onPointerMove={move} onPointerLeave={leave} aria-label={label} className="card3d relative block aspect-[2/3] w-full focus-visible:outline-2 focus-visible:outline-[var(--accent)]">
        <div className="absolute inset-0 transition-transform duration-700 motion-reduce:duration-0" style={{ transformStyle: "preserve-3d", transform: flipped ? "rotateY(180deg)" : "none" }}>
          <div className="card-face absolute inset-0 border border-[var(--accent)]">{back}</div>
          <div className="card-face absolute inset-0 border border-[var(--accent)]" style={{ transform: "rotateY(180deg)" }}>{front}</div>
        </div>
      </button>
    </div>
  );
}
