"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { createPile } from "./headPhysics";
import s from "./Paper.module.css";

// Draw in the original dray.svg coordinate system, inside the glasses.
const faces = [
  null,
  <path key="happy" d="M130 309q24-38 48 0m112 0q24-38 48 0M209 379q24 28 48 0" />,
  <g key="surprise" fill="black"><circle cx="154" cy="301" r="13"/><circle cx="314" cy="301" r="13"/><ellipse cx="233" cy="386" rx="9" ry="13"/></g>,
  <path key="wink" d="M136 290l35 12-35 12M314 287v27M211 385q28 10 46-8" />,
  <g key="stars" fill="black" strokeWidth="4">
    {[154,314].map(x => <path key={x} transform={`translate(${x} 301)`} d="M0-37Q5-5 34 0Q5 5 0 37Q-5 5-34 0Q-5-5 0-37"/>)}
    <path d="M209 378h48q-24 44-48 0Z"/>
  </g>,
  <path key="dazed" d="M136 283l36 36m0-36-36 36m160-36 36 36m0-36-36 36M207 388q13-15 26-3t26-3" />,
  <g key="love" fill="black" strokeWidth="4">
    {[154,314].map(x => <path key={x} transform={`translate(${x} 301)`} d="M0 31C-71-14-24-49 0-20C24-49 71-14 0 31Z"/>)}
    <path d="M213 381q20 24 40 0" strokeWidth="12" fill="none"/>
  </g>,
];

export default function DrayHead() {
  const [index, setIndex] = useState(0);
  const pile = useRef<ReturnType<typeof createPile> | null>(null);
  const dropping = useRef(false);
  const face = faces[index % faces.length];

  useEffect(() => () => pile.current?.destroy(), []);

  async function drop(button: HTMLButtonElement) {
    if (dropping.current) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIndex(i => i + 1);
      return;
    }

    dropping.current = true;
    const sticker = button.firstElementChild as HTMLElement;
    const sway = sticker.animate([
      { transform: "rotate(0)" }, { transform: "rotate(-23deg)" },
      { transform: "rotate(9deg)" }, { transform: "rotate(-8deg)" },
    ], { duration: 290, easing: "ease-in-out", fill: "forwards" });

    try {
      const [{ createPile }] = await Promise.all([import("./headPhysics"), sway.finished]);
      if (!button.isConnected) return;
      pile.current ??= createPile();
      pile.current.drop(sticker, button.getBoundingClientRect(), index % 2 ? -1 : 1);
    } catch {
      // Keep expression changes working even if the physics chunk is offline.
      sway.cancel();
    } finally {
      dropping.current = false;
      if (button.isConnected) setIndex(i => i + 1);
    }
  }

  return (
    <button className={s.head} type="button" aria-label="Drop Dray and reveal a new expression"
      onClick={event => drop(event.currentTarget)}>
      <span key={index} className={s.sticker} data-new={index > 0}>
        <Image src="/dray.svg" alt="" width={496} height={476} priority draggable={false} />
        {face && <svg viewBox="-8 -8 496 476" aria-hidden="true">
          <path fill="#faf9ed" d="M117 289h75v25h-75zM276 289h75v25h-75zM207 374h52v22h-52z"/>
          <g stroke="black" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" fill="none">{face}</g>
        </svg>}
      </span>
    </button>
  );
}
