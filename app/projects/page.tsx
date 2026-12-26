"use client";

import Link from "@/components/PageTurn";
import Paper, { tint } from "@/components/Paper";
import ProjectCover from "@/components/ProjectCover";
import { useProjectOrder, orderLabels } from "@/lib/useProjectOrder";
import s from "@/components/Paper.module.css";

export default function ProjectsPage() {
  const { projects, order, changeOrder } = useProjectOrder();
  return (
    <Paper title="Projects" note="Games, apps & experiments" tools={
      <div className={s.toolbar}>
        <span>{projects.length} projects</span>
        <label>Sort by <select value={order} onChange={e => changeOrder(e.target.value)}>
          {Object.entries(orderLabels).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
        </select></label>
      </div>
    }>
      <div className={s.wall}>
        {projects.map((project, i) => (
          <Link key={project.slug} id={project.slug} href={"/projects/" + project.slug}
            className={s.tile} style={tint(project.slug)}>
            <div className={s.print}><ProjectCover project={project} /></div>
            <div className={s.caption}>
              <div><span className={s.note}>0{i + 1} / {project.season}</span>
                <h2>{project.name}&nbsp;↗</h2>
                <p>{project.tagline}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </Paper>
  );
}
