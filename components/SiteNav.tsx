import Link from "@/components/PageTurn";
import { SITE_CONFIG } from "@/lib/projects";
import styles from "@/app/home.module.css";

export function Header() {
  const email = SITE_CONFIG.socials.find(s => s.label === "email")!;
  return (
    <header>
      <Link className={styles.issue} href="/" aria-label="Home">
        <svg viewBox="0 0 50 50" aria-hidden="true">
          <path d="M21 1l8 1-1 16L42 7l5 7-15 10 17 4-2 9-17-6 7 16-9 3-5-17-10 14-7-6 12-13-17 1 1-9 16 2L6 10l7-5 10 13Z"/>
        </svg>
        Portfolio ’{String(new Date().getFullYear()).slice(-2)}
      </Link>
      <nav aria-label="Portfolio">
        <Link href="/projects">Projects</Link>
        <Link href="/designs">Designs</Link>
        <Link href="/portfolio">About</Link>
        <a className={styles.contact} href={email.href}>Say hi ↗</a>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer>
      <span>© {new Date().getFullYear()} Ali Andrei Tanting</span>
      <nav aria-label="Social and archive links">
        <Link className={styles.legacy} href="/legacy">Legacy version ↗</Link>
        {SITE_CONFIG.socials.filter(s => s.label !== "email").map(s =>
          <a href={s.href} key={s.label}>{s.label === "github" ? "GitHub" : s.label === "linkedin" ? "LinkedIn" : "X"} ↗</a>
        )}
      </nav>
    </footer>
  );
}
