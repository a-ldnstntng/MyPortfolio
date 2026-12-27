"use client";

import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import s from "./DrayPin.module.css";

export default function DrayPin() {
  const button = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const closing = useRef(false);
  const [failed, setFailed] = useState(false);

  function tilt(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType === "touch") return;
    const pin = event.currentTarget;
    const rect = pin.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    pin.style.setProperty("--rx", -y * 29 + "deg");
    pin.style.setProperty("--ry", x * 29 + "deg");
    pin.style.setProperty("--shine", x * 47 + "%");
  }

  function reveal(reverse: boolean) {
    const rect = button.current!.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    return dialog.current!.animate([
      { clipPath: `circle(${rect.width / 2}px at ${x}px ${y}px)` },
      { clipPath: "circle(150vmax at 50% 50%)" },
    ], {
      duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : reverse ? 340 : 510,
      easing: "cubic-bezier(.65,0,.2,1)",
      direction: reverse ? "reverse" : "normal",
    });
  }

  function play() {
    const film = video.current!;
    setFailed(false);
    dialog.current!.showModal();
    if (film.error) film.load();
    film.currentTime = 0;
    // Start within the click gesture so mobile browsers allow sound.
    film.play().catch(() => {
      if (film.error) setFailed(true);
    });
    reveal(false);
  }

  function close() {
    const panel = dialog.current!;
    if (!panel.open || closing.current) return;
    closing.current = true;
    video.current!.pause();
    reveal(true).onfinish = () => {
      panel.close();
      closing.current = false;
      button.current?.focus({ preventScroll: true });
    };
  }

  return (
    <>
      <button type="button" ref={button} className={s.pin} data-film-pin aria-label="Play Dray film, 12 seconds"
        aria-haspopup="dialog" onPointerMove={tilt} onClick={play}>
        <span className={s.badge}>
          <Image src="/dray-pin.webp" alt="" width={480} height={480} priority draggable={false} />
        </span>
        <span className={s.hint}>▶&nbsp; Play film</span>
      </button>
      <dialog ref={dialog} className={s.film} aria-label="Dray film"
        onCancel={event => { event.preventDefault(); close(); }}>
        <video ref={video} src="/dray-pinned.mp4" controls playsInline preload="none"
          aria-label="Animated Dray pins and stickers with instrumental music"
          onEnded={close} onError={() => setFailed(true)} />
        {failed && <p role="alert">The film couldn’t load. Close and tap the pin to retry.</p>}
        <button type="button" onClick={close} aria-label="Close film">×</button>
      </dialog>
    </>
  );
}
