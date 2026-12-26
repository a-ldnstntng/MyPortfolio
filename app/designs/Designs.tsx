"use client";

import { useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Paper from "@/components/Paper";
import s from "@/components/Paper.module.css";

const designs = [
  { id: "taily", title: "Taily", color: "#ffabc4", alt: "Illustrated pet care dashboard, walk timer and weight dial" },
  { id: "plated", title: "Plated V1", color: "#9cdcff", alt: "Nutrition journal, salmon poke bowl and water tracker" },
  { id: "loop", title: "Loop", color: "#b6abff", alt: "Daily habits beside a vinyl turntable focus timer" },
  { id: "zest", title: "Plated V2 / Zest", color: "#ffb754", alt: "Orange mascot, oversized lunch lettering and a splashing glass of water" },
  { id: "porch", title: "Porch", color: "#85dfae", alt: "Sticker-style family map, trip speed playback and Porch Bell safety alerts" },
];

export default function Designs() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const current = designs[index];
  function step(delta: number) {
    setIndex(i => (i + delta + designs.length) % designs.length);
  }
  return (
    <Paper title="Designs" color="#ffda43" note="Mockups made using my own design.md skill">
      <div className={s.designs}>
        {designs.map((item, i) => (
          <button key={item.id} style={{ "--tint": item.color } as CSSProperties} onClick={() => {
            setIndex(i);
            dialog.current?.showModal();
          }}>
            <Image src={"/designs/" + item.id + ".png"} alt={item.alt} width={1366} height={924} />
            <span className={s.note}>{item.title}&nbsp;↗</span>
          </button>
        ))}
      </div>
      <dialog className={s.viewer} ref={dialog} aria-label="Design mockups" onKeyDown={e => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}>
        <div className={s.controls}>
          <a href={"/designs/" + current.id + ".png"} target="_blank" rel="noreferrer">Full size ↗</a>
          <button onClick={() => dialog.current?.close()}>Close ×</button>
        </div>
        <Image src={"/designs/" + current.id + ".png"} alt={current.alt} width={1366} height={924} />
        <div className={s.controls}>
          <button onClick={() => step(-1)} aria-label="Previous image">←</button>
          <span aria-live="polite">{index + 1} / {designs.length} · {current.title}</span>
          <button onClick={() => step(1)} aria-label="Next image">→</button>
        </div>
      </dialog>
    </Paper>
  );
}
