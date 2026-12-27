import DrayPin from "@/components/DrayPin";
import StickerDrop from "@/components/StickerDrop";
import Image from "next/image";
import Link from "@/components/PageTurn";
import { Header, Footer } from "@/components/SiteNav";
import styles from "./home.module.css";

export const metadata = { title: "Dray — Ali Andrei Tanting" };
export const viewport = { themeColor: "#70d580" };

export default function Home() {
  return (
    <main className={styles.home}>
      <StickerDrop />
      <div className={styles.paper}>
        <Header />
        <div className={styles.poster}>
          <h1><Image src="/dray-lettering.svg" alt="Dray" width={800} height={385} priority /></h1>
          <span className={styles.signature}>aka Ali Andrei Tanting</span>
          <svg className={styles.marks} viewBox="0 0 1000 430" aria-hidden="true">
            <g fill="none" stroke="black" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M52 86 24 59M83 71Q72 49 71 30M34 113 3 105"/>
              <path d="M876 115Q890 78 916 50M907 130L964 97M928 155L971 150"/>
              <path strokeWidth="5" d="M96 369Q179 357 269 366Q207 366 186 380"/>
              <path strokeWidth="5" d="M407 367Q514 425 639 364L604 363M639 364L617 392"/>
            </g>
            <path d="M771 18Q773 49 802 50Q775 56 769 85Q766 57 738 52Q768 47 771 18M871 306Q873 335 902 340Q875 345 870 373Q867 346 842 341Q867 334 871 306"/>
          </svg>
          <DrayPin />
        </div>
      </div>
      <section className={styles.intro} aria-label="Introduction">
        <p>
          <span className={styles.location}>CS student in Manila.</span>{" "}
          Building and designing with agents.
        </p>
        <Link className={styles.work} href="/projects">View projects <span>↗</span></Link>
      </section>
      <Footer />
    </main>
  );
}
