"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Paper from "@/components/Paper";
import s from "@/components/Paper.module.css";

const designs = [
  { id: "taily", title: "Taily", color: "#ffabc4", bg: "#eceeed", w: 1340, h: 910, alt: "Illustrated pet care dashboard, walk timer and weight dial" },
  { id: "plated", title: "Plated V1", color: "#9cdcff", bg: "#e8e9e6", w: 1260, h: 888, alt: "Nutrition journal, salmon poke bowl and water tracker" },
  { id: "loop", title: "Loop", color: "#b6abff", bg: "#ffffff", w: 1366, h: 905, alt: "Daily habits beside a vinyl turntable focus timer" },
  { id: "zest", title: "Plated V2 / Zest", color: "#ffb754", bg: "#e8e9e6", w: 1260, h: 888, alt: "Orange mascot, oversized lunch lettering and a splashing glass of water" },
  { id: "porch", title: "Porch", color: "#85dfae", bg: "#e4edff", w: 1280, h: 866, alt: "Sticker-style family map, trip speed playback and Porch Bell safety alerts" },
];

export default function Designs() {
  const dialog = useRef<HTMLDialogElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const current = designs[index];
  const demoUrl = "/designs/demos/" + current.id + ".html";

  useEffect(() => {
    const el = frame.current;
    if (!open || !el) return;
    const measure = () => setBox({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [open]);

  useEffect(() => {
    const sync = () => setFullscreen(document.fullscreenElement === dialog.current);
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);

  function openDemo(i: number) {
    setIndex(i);
    setLoaded(false);
    setOpen(true);
    dialog.current?.showModal();
  }

  function closeDemo() {
    if (document.fullscreenElement === dialog.current) {
      document.exitFullscreen().catch(() => {});
    }
    setFullscreen(false);
    dialog.current?.close();
  }

  async function toggleFullscreen() {
    const el = dialog.current;
    if (!el) return;
    if (document.fullscreenElement === el) {
      await document.exitFullscreen().catch(() => {});
      setFullscreen(false);
      return;
    }
    if (el.requestFullscreen) {
      try {
        await el.requestFullscreen();
        setFullscreen(true);
        return;
      } catch {
        // Fall back to full-viewport CSS expansion below
      }
    }
    setFullscreen(v => !v);
  }

  function step(delta: number) {
    setLoaded(false);
    setIndex(i => (i + delta + designs.length) % designs.length);
  }

  const scaled = box.w >= 720 && box.h > 0;
  const scale = scaled ? Math.min(box.w / current.w, box.h / current.h) : 1;
  const iframeStyle: CSSProperties = scaled
    ? {
        width: current.w,
        height: current.h,
        position: "absolute",
        left: "50%",
        top: "50%",
        transform: `translate(-50%, -50%) scale(${scale})`,
        transformOrigin: "center center",
      }
    : { width: "100%", height: "100%" };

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
        className={fullscreen ? `${s.viewer} ${s.expanded}` : s.viewer}
        ref={dialog}
        aria-label={current.title + " interactive prototype"}
        onClose={() => { setOpen(false); setLoaded(false); setFullscreen(false); }}
        onClick={e => {
          const rect = dialog.current?.getBoundingClientRect();
          if (rect && (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom)) {
            closeDemo();
          }
        }}
        onKeyDown={e => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
      >
        <div className={s.controls}>
          <div className={s.actions}>
            <button type="button" onClick={toggleFullscreen}>
              {fullscreen ? "Exit full screen" : "Full screen ⛶"}
            </button>
            <a href={demoUrl} target="_blank" rel="noreferrer">Open tab ↗</a>
          </div>
          <button type="button" onClick={closeDemo}>Close ×</button>
        </div>
        <div className={s.frame} ref={frame} style={{ background: current.bg }}>
          {open && !loaded && <span className={s.loading}>Loading {current.title}…</span>}
          {open && box.w > 0 && (
            <iframe
              key={current.id}
              src={demoUrl}
              title={current.title + " interactive prototype"}
              style={iframeStyle}
              onLoad={() => setLoaded(true)}
            />
          )}
        </div>
        <div className={s.controls}>
          <button type="button" onClick={() => step(-1)} aria-label="Previous prototype">←</button>
          <span aria-live="polite">{index + 1} / {designs.length} — {current.title}</span>
          <button type="button" onClick={() => step(1)} aria-label="Next prototype">→</button>
        </div>
      </dialog>
    </Paper>
  );
}
