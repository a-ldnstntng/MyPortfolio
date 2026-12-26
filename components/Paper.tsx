import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { Footer, Header } from "./SiteNav";
import home from "@/app/home.module.css";
import s from "./Paper.module.css";

export const colors: Record<string, string> = {
  pila: "#ff99bb", rxpill: "#85dfae", txguard: "#d5ee55", helix: "#a9afff",
  "yung-sampay": "#ffba56", resetaph: "#8cdafa", "ligtas-metro": "#ffdb42",
};

export function tint(slug: string) {
  return { "--tint": colors[slug] } as CSSProperties;
}

export default function Paper({ title, note, color, children, tools }: {
  title: string; note: string; color?: string; children: ReactNode; tools?: ReactNode;
}) {
  return (
    <main id="main-content" className={home.home + " " + s.sheet} style={{ "--green": color } as CSSProperties}>
      <div className={home.paper + " " + s.top}>
        <Header />
        <div className={s.banner}>
          <div>
            <div className={s.note}>{note}</div>
            <h1 className={title.length > 12 ? s.long : undefined}>{title}</h1>
          </div>
          <Image className={s.head} src="/dray.svg" alt="" width={480} height={460} priority />
        </div>
      </div>
      {tools}
      {children}
      <Footer />
    </main>
  );
}
