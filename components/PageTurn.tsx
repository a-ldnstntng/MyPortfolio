"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { ComponentProps, ReactNode } from "react";
import s from "./PageTurn.module.css";

const sections: Record<string, [string, string]> = {
  "/": ["Home", "#70d580"],
  "/projects": ["Projects", "#ffdb42"],
  "/designs": ["Designs", "#ff99bb"],
  "/portfolio": ["About", "#8cdafa"],
  "/legacy": ["Legacy", "#b5acff"],
};

const Turn = createContext<((url: URL) => void) | null>(null);

export default function PageLink({ onClick, ...props }: ComponentProps<typeof Link>) {
  const turn = useContext(Turn);
  return (
    <Link {...props} onClick={event => {
      onClick?.(event);
      const a = event.currentTarget;
      if (!turn || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
        a.target || a.hasAttribute("download") || a.origin !== location.origin ||
        a.pathname === location.pathname || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      event.preventDefault();
      turn(new URL(a.href));
    }} />
  );
}

export function PageTurn({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [target, setTarget] = useState<URL | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [label, color] = sections[target?.pathname ?? "/"] ?? ["Project", "#ffba56"];
  const arrived = target?.pathname === pathname;

  useEffect(() => {
    if (!target) return;
    const panel = dialog.current!;
    panel.showModal();
    const cancel = () => setTarget(null);
    const fallback = window.setTimeout(cancel, 8000);
    window.addEventListener("popstate", cancel);
    return () => {
      panel.close();
      window.clearTimeout(fallback);
      window.removeEventListener("popstate", cancel);
    };
  }, [target]);

  useEffect(() => {
    if (!target) return;
    // Keep the previous page in view until the paper covers it.
    const timer = arrived
      ? window.setTimeout(() => setTarget(null), 330)
      : window.setTimeout(() => router.push(target.pathname + target.search + target.hash), 220);
    return () => window.clearTimeout(timer);
  }, [target, arrived, router]);

  return (
    <Turn.Provider value={setTarget}>
      {children}
      <dialog ref={dialog} className={s.stage} aria-label={`Opening ${label}`}
        onCancel={() => setTarget(null)}>
        <div className={s.sheet + (arrived ? " " + s.leave : "")} style={{ backgroundColor: color }}>
          <div className={s.mark}>
            <Image src="/dray-pin.webp" alt="" width={480} height={480} priority />
            <svg viewBox="0 0 300 180" aria-hidden="true">
              <path d="M44 14Q46 47 74 48Q46 51 44 82Q41 51 14 48Q41 45 44 14M253 107Q256 131 278 133Q256 135 253 160Q250 135 228 133Q250 131 253 107"/>
              <path d="M239 46l17-23m-4 39 27-12M57 123l-21 14m14-33-24 4" stroke="currentColor" strokeWidth="6" strokeLinecap="round"/>
            </svg>
          </div>
          <span>{label}</span>
        </div>
      </dialog>
    </Turn.Provider>
  );
}
