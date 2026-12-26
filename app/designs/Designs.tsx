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
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const current = designs[index];
  const demoUrl = "/designs/demos/" + current.id + ".html";

  function openDemo(i: number) {
    setIndex(i);
    setLoaded(false);
    setOpen(true);
    dialog.current?.showModal();
  }

  function closeDemo() {
    dialog.current?.close();
  }

  function step(delta: number) {
    setLoaded(false);
    setIndex(i => (i + delta + designs.length) % designs.length);
  }

  return (
    <Paper title="Designs" color="#ffda43" note="Mockups made using my own design.md skill">
      <div className={s.designs}>
        {designs.map((item, i) => (
          <button key={item.id} style={{ "--tint": item.color } as CSSProperties} onClick={() => openDemo(i)}>
            <Image src={"/designs/" + item.id + ".png"} alt={item.alt} width={1366} height={924} />
            <span className={s.note}>{item.title}&nbsp;↗</span>
          </button>
        ))}
      </div>
      <dialog
        className={s.viewer}
        ref={dialog}
        aria-label={current.title + " interactive prototype"}
        onClose={() => { setOpen(false); setLoaded(false); }}
        onClick={e => {
          const box = dialog.current?.getBoundingClientRect();
          if (box && (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom)) {
            closeDemo();
          }
        }}
        onKeyDown={e => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
      >
        <div className={s.controls}>
          <a href={demoUrl} target="_blank" rel="noreferrer">Open full screen ↗</a>
          <button type="button" onClick={closeDemo}>Close ×</button>
        </div>
        <div className={s.frame}>
          {open && !loaded && <span className={s.loading}>Loading {current.title}…</span>}
          {open && (
            <iframe
              key={current.id}
              src={demoUrl}
              title={current.title + " interactive prototype"}
              onLoad={() => setLoaded(true)}
            />
          )}
        </div>
        <div className={s.controls}>
          <button type="button" onClick={() => step(-1)} aria-label="Previous prototype">←</button>
          <span aria-live="polite">{index + 1} / {designs.length} · {current.title}</span>
          <button type="button" onClick={() => step(1)} aria-label="Next prototype">→</button>
        </div>
      </dialog>
    </Paper>
  );
}
