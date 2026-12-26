"use client";

import Link from "@/components/PageTurn";
import { notFound } from "next/navigation";
import ProjectCover from "./ProjectCover";
import Paper, { colors, tint } from "./Paper";
import { useProjectOrder } from "@/lib/useProjectOrder";
import s from "./Paper.module.css";

import Image from "next/image";

const screens: Record<string, string[][]> = {
  "ligtas-metro": [
    ["01-ground-truth", "Road conditions"],
    ["02-flood-radar-3d", "Flood radar"],
    ["05-street-view-360", "Street view"],
  ],
  resetaph: [
    ["01-home", "Scan a prescription"],
    ["02-review", "Review the details"],
    ["04-results-schedule", "View the schedule"],
  ],
};

function ScreenStrip({ slug }: { slug: string }) {
  if (!screens[slug]) return null;
  return (
    <div className={s.strip}>
      {screens[slug].map(([file, caption]) => (
        <figure key={file}>
          <Image src={"/projects/" + slug + "/" + file + "-mobile.png"} width={390} height={844} alt={caption} />
          <figcaption className={s.note}>{caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export default function ProjectDetailClient({ slug }: { slug: string }) {
  const { projects } = useProjectOrder();
  const index = projects.findIndex(p => p.slug === slug);
  const project = projects[index];
  if (!project) notFound();
  const previous = projects[index - 1];
  const next = projects[index + 1];

  return (
    <Paper title={project.name} note={project.season} color={colors[slug]}>
      <div className={s.toolbar}>
        <Link href={"/projects#" + slug}>← All projects</Link>
        <div className={s.links}>
          {project.github && <a href={project.github}>GitHub ↗</a>}
          {project.liveUrl && <a href={project.liveUrl}>Live site ↗</a>}
        </div>
      </div>
      <article style={tint(slug)}>
        <div className={s.lead}>
          <div className={s.print}><ProjectCover project={project} /></div>
          <div><h2>{project.subtitle}</h2><p>{project.tagline}</p></div>
        </div>
        <div className={s.story}>
          <div><h2>Overview</h2>{project.overview.map(p => <p key={p}>{p}</p>)}
            <h3>Built with</h3><p>{project.tags.join(" · ")}</p>
          </div>
          <div><h2>How it works</h2>
            {project.features.map(f => <section key={f.title}><h3>{f.title}</h3><p>{f.detail}</p></section>)}
          </div>
        </div>
        <ScreenStrip slug={slug} />
      </article>
      <nav aria-label="More projects" className={s.turn}>
        {previous && <Link href={"/projects/" + previous.slug}>← {previous.name}</Link>}
        {next && <Link href={"/projects/" + next.slug}>{next.name} →</Link>}
      </nav>
    </Paper>
  );
}
