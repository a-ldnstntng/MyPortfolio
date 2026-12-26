import Paper from "@/components/Paper";
import Link from "@/components/PageTurn";
import { SITE_CONFIG } from "@/lib/projects";
import s from "@/components/Paper.module.css";

export const metadata = { title: "About — Dray" };

export default function PortfolioPage() {
  return (
    <Paper title="About me" note="Ali Andrei Tanting" color="#ffa5bf">
      <div className={s.story}>
        <div id="about">
          <h2>Hey, I’m Dray.</h2>
          <p>I’m a computer science student at the Polytechnic University of the Philippines in Manila. I build web apps and indie games.</p>
          <p>Two of my projects start with the same question. What happens when it rains in Manila? In <Link href="/projects/ligtas-metro">LIGTAS METRO</Link>, you check which roads are passable. In <Link href="/projects/yung-sampay">Nanay’s Rooftop Laundry</Link>, you race to save the laundry.</p>
          <Link id="projects" href="/projects">All projects ↗</Link>
        </div>
        <div>
          <h2>My toolbox</h2>
          <p>TypeScript, React, Node.js, Python, PostgreSQL, Godot and Blender. I also experiment with AI agents in my development workflow.</p>
          <h3>More work</h3>
          <a href="https://github.com/a-ldnstntng/airelay">AIRelay on GitHub ↗</a>
          <h3 id="contact">Say hi</h3>
          <a href={SITE_CONFIG.socials.find(s => s.label === "email")!.href}>Email ↗</a>{" · "}
          <a href="https://www.facebook.com/a.ldnstntng">Facebook ↗</a>
        </div>
      </div>
    </Paper>
  );
}
