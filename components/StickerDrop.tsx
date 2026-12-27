"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import home from "@/app/home.module.css";
import s from "./StickerDrop.module.css";

// Runs during HTML parsing, before the poster paints. Fail open on slow or blocked JS.
const prepare = `try {
  if (!sessionStorage.getItem("dray:entered") && !location.hash &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    sessionStorage.setItem("dray:entered", "1");
    document.documentElement.dataset.drop = "waiting";
    setTimeout(() => { delete document.documentElement.dataset.drop }, 3000);
  }
} catch {}`;

const sparks = [[-.68, -.34, .24], [.67, .26, .2], [.55, -.58, .14], [-.52, .55, .15]];
const clamp = (x: number) => Math.min(1, Math.max(0, x));
const ease = (x: number) => 1 - (1 - clamp(x)) ** 3;
const smooth = (x: number) => clamp(x) ** 2 * (3 - 2 * clamp(x));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export default function StickerDrop() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.drop !== "waiting") return;
    const overlay = stage.current!;
    const page = overlay.parentElement!;
    const drop = overlay.querySelector<HTMLElement>("." + s.drop)!;
    const eyes = drop.querySelectorAll("rect");
    const gloss = drop.querySelector<HTMLElement>("." + s.gloss)!;
    const stars = overlay.querySelectorAll<SVGSVGElement>("." + s.star);
    const pin = page.querySelector<HTMLElement>("[data-film-pin]")!;
    const paper = page.querySelector<HTMLElement>("." + home.paper)!;
    const logo = page.querySelector("h1")!;
    const marks = page.querySelector<SVGSVGElement>("." + home.marks)!;
    const signature = page.querySelector<HTMLElement>("." + home.signature)!;
    const rest = page.querySelectorAll<HTMLElement>("header, section, footer");
    const events = new AbortController();
    const options = { signal: events.signal };
    let frame = 0;

    function finish() {
      cancelAnimationFrame(frame);
      events.abort();
      delete root.dataset.drop;
      paper.style.removeProperty("transform");
      signature.style.removeProperty("clip-path");
      marks.style.removeProperty("opacity");
      for (const el of [logo, ...Array.from(rest)]) {
        el.style.removeProperty("opacity");
        el.style.removeProperty("transform");
      }
    }

    function start() {
      if (events.signal.aborted) return;
      if (!root.dataset.drop || window.scrollY || document.hidden) return finish();
      const r = pin.getBoundingClientRect();
      if (!r.width) return finish();
      const cx = window.innerWidth / 2, cy = window.innerHeight / 2;
      const tx = r.left + r.width / 2, ty = r.top + r.height / 2;
      const size = Math.min(266, cy * .62, cx * .81);
      const travel = paper.offsetHeight + 80;
      drop.style.width = r.width + "px";
      stars.forEach((star, i) => {
        const [x, y, width] = sparks[i];
        star.style.left = cx + size * (x - width / 2) + "px";
        star.style.top = cy + size * (y - width / 2) + "px";
        star.style.width = size * width + "px";
      });

      const started = performance.now();
      function draw(now: number) {
        const t = now - started;
        if (t >= 1660 || !root.dataset.drop) return finish();

        // Fall under gravity, rebound, then arc into the measured film button.
        const flight = smooth((t - 1010) / 505);
        const scale = mix(size / r.width, 1, flight);
        const x = mix(cx, tx, flight);
        let y = mix(cy, ty, flight) - size * .28 * Math.sin(Math.PI * flight);
        let angle = mix(-6, 8, flight) + 12 * Math.sin(Math.PI * flight);
        if (t < 390) {
          const u = clamp((t - 55) / 335);
          y = mix(-size * .6, cy, u * u);
          angle = mix(-64, 10, u);
        } else if (t < 680) {
          const u = (t - 390) / 290;
          y -= size * .23 * 4 * u * (1 - u);
          angle = mix(10, -6, ease(u));
        }
        const squash = 1 - .065 * Math.sin(Math.PI * clamp((t - 368) / 66));
        drop.style.transform = `translate3d(${x-r.width/2}px,${y-r.height/2}px,0) scale(${scale/squash},${scale*squash}) rotate(${angle}deg)`;

        const open = ease((t - 625) / 78) * (1 - smooth((t - 1025) / 80));
        const look = open * mix(-18, 20, smooth((t - 795) / 85));
        const width = 94 - 57 * open, height = 24 + 46 * open;
        eyes.forEach((eye, i) => {
          eye.setAttribute("x", String(380 + i * 224 + look - width / 2));
          eye.setAttribute("y", String(600 - height / 2));
          eye.setAttribute("width", String(width));
          eye.setAttribute("height", String(height));
        });
        gloss.style.transform = `translateX(${mix(-90, 90, smooth((t-350)/580))}%)`;
        stars.forEach((star, i) => {
          const u = clamp((t - 610 - i * 38) / 385);
          star.style.transform = `scale(${Math.sin(u*Math.PI)**.7}) rotate(${u*32-16}deg)`;
        });

        paper.style.transform = `translateY(${-travel*(1-ease((t-995)/412))}px)`;
        const pop = clamp((t - 1190) / 350);
        logo.style.opacity = String(clamp(pop * 6));
        logo.style.transform = `translateY(${(1-ease(pop))*65}px) scale(${1+2.65*(pop-1)**3+1.65*(pop-1)**2})`;
        signature.style.clipPath = `inset(0 ${100-100*ease((t-1330)/285)}% 0 0)`;
        marks.style.opacity = String(smooth((t - 1360) / 205));
        rest.forEach((el, i) => {
          const v = ease((t - 1230 - i * 65) / 280);
          el.style.opacity = String(v);
          el.style.transform = `translateY(${(1-v)*15}px)`;
        });
        frame = requestAnimationFrame(draw);
      }
      root.dataset.drop = "playing";
      draw(started);
    }

    overlay.addEventListener("click", finish, options);
    window.addEventListener("keydown", finish, options);
    window.addEventListener("resize", finish, options);
    window.addEventListener("scroll", finish, options);
    document.addEventListener("visibilitychange", finish, options);
    matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", finish, options);
    drop.querySelector("img")!.decode().then(start, () => {
      if (!events.signal.aborted) finish();
    });
    return () => {
      events.abort();
      if (frame) finish();
    };
  }, []);

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: prepare }} />
      <div className={s.stage} ref={stage} aria-hidden="true">
        <div className={s.drop}>
          <Image src="/dray-drop.webp" alt="" width={1200} height={1200} priority />
          <svg viewBox="0 0 1000 1000"><rect rx="15"/><rect rx="15"/></svg>
          <div className={s.gloss} />
        </div>
        {sparks.map((_, i) => (
          <svg className={s.star} key={i} viewBox="0 0 100 100">
            <path d="M49 0Q55 46 99 50Q55 54 50 100Q46 55 1 51Q46 46 49 0"/>
          </svg>
        ))}
      </div>
    </>
  );
}
