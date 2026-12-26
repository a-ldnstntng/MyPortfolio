"use client";

import Image from "next/image";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import s from "./ManilaClock.module.css";

const timeZone = "Asia/Manila";
const manila = new Intl.DateTimeFormat("en-US", {
  timeZone, hourCycle: "h23", hour: "2-digit", minute: "2-digit",
});
const year = new Intl.DateTimeFormat("en-US", { timeZone, year: "2-digit" });
const ManilaNow = createContext<number | null>(null);

export function ManilaTimeProvider({ children }: { children: ReactNode }) {
  const [timestamp, setTimestamp] = useState<number | null>(null);

  useEffect(() => {
    let timer: number;
    function update() {
      window.clearTimeout(timer);
      const now = Date.now();
      setTimestamp(now);
      timer = window.setTimeout(update, 60000 - now % 60000);
    }
    update();
    document.addEventListener("visibilitychange", update);
    return () => {
      document.removeEventListener("visibilitychange", update);
      window.clearTimeout(timer);
    };
  }, []);

  return <ManilaNow.Provider value={timestamp}>{children}</ManilaNow.Provider>;
}

export function PortfolioYear() {
  const now = useContext(ManilaNow);
  return now === null ? null : ` ’${year.format(now)}`;
}

export default function ManilaClock() {
  const now = useContext(ManilaNow);
  const time = now === null ? "" : manila.format(now);
  const [greeting, setGreeting] = useState(false);
  const reset = useRef<number>();
  useEffect(() => () => window.clearTimeout(reset.current), []);

  const [hours, minutes] = time.split(":");
  const hour = Number(hours);
  const night = !!time && (hour >= 22 || hour < 6);

  function greet() {
    window.clearTimeout(reset.current);
    setGreeting(true);
    reset.current = window.setTimeout(() => setGreeting(false), 1800);
  }

  return (
    <div className={s.clock}>
      <button type="button" className={s.dray} data-asleep={night && !greeting}
        aria-label={night ? "Wake Dray for a moment" : "Say hi to Dray"} onClick={greet}>
        <span className={s.face} aria-hidden="true">
          <Image src="/dray.svg" alt="" width={48} height={46} draggable={false} />
          <svg viewBox="-8 -8 496 476">
            <path fill="#faf9ed" d="M116 287h77v29h-77zM276 287h77v29h-77z"/>
            {greeting && !night ? [154,314].map(x => (
              <path key={x} transform={`translate(${x} 301)`} d="M0-40Q5-5 36 0Q5 5 0 40Q-5 5-36 0Q-5-5 0-40"/>
            )) : (
              <g className={s.eyes}>
                <ellipse cx="154" cy="301" rx="17" ry="29"/>
                <ellipse cx="314" cy="301" rx="17" ry="29"/>
              </g>
            )}
          </svg>
        </span>
        <span className={s.dream} aria-hidden="true"><i>z</i><i>Z</i></span>
      </button>
      Manila, PH
      <time dateTime={time || undefined}>{time && `${hour % 12 || 12}:${minutes} ${hour < 12 ? "AM" : "PM"}`}</time>
    </div>
  );
}
