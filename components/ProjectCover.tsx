"use client";

import React from "react";
import Image from "next/image";
import type { ProjectItem } from "@/lib/projects";

export default function ProjectCover({
  project,
  className = "",
}: {
  project: ProjectItem;
  className?: string;
}) {
  return (
    <div
      className={`relative h-full w-full overflow-hidden select-none ${className}`}
    >
      {project.mockupVariant === "ligtas" && <LigtasPresentation />}
      {project.mockupVariant === "resetaph" && <ResetaPresentation />}
      {project.mockupVariant === "txguard" && (
        <Image src={project.cover} fill draggable={false} className="bg-[#101110] object-contain"
          alt="TxGuard Studio highlighting a rollback command, its transition in the state diagram, and the savepoint stack" />
      )}
      {project.mockupVariant === "pila" && (
        <Image src={project.cover} fill draggable={false} className="bg-[#170f1b] object-contain"
          alt="Pila dashboard showing the next appointment, queue ticket A-024, recent visits, and calendar" />
      )}
      {project.mockupVariant === "rxpill" && (
        <div className="relative h-full bg-[#d9eee4]">
          <Image src={project.cover} fill draggable={false} className="object-contain p-[5%]"
            alt="Three RxPill screens showing a flower garden filling out as entries are logged" />
        </div>
      )}
      {project.mockupVariant === "helix" && (
        <Image src={project.cover} fill draggable={false} className="bg-black object-contain"
          alt="HELIX Studio with a rule in the editor and three sample readings in the input table" />
      )}
      {project.mockupVariant === "yung-sampay" && (
        <Image src={project.cover} fill draggable={false} className="bg-[#26332f] object-contain"
          alt="Nanay’s Rooftop Laundry main menu beside a Filipino neighborhood with rooftop clotheslines" />
      )}
    </div>
  );
}

// Screenshot-led covers share one composition so artwork scales with its card.
function PhoneScreenshot({ src, alt, className }: { src: string; alt: string; className: string }) {
  return (
    <div className={`project-phone ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={780} height={1688} draggable={false} />
    </div>
  );
}

function LigtasPresentation() {
  return (
    <div className="project-art project-art-ligtas">
      <div className="project-art-brand">
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M16 3 30 28H2L16 3Z" fill="currentColor"/><path d="M16 12v7m0 4v.5" stroke="#34351b" strokeWidth="2.5" strokeLinecap="round"/></svg>
        <span>LIGTAS METRO</span>
      </div>
      <PhoneScreenshot className="project-phone-back" src="/projects/ligtas-metro/01-ground-truth-mobile.png" alt="LIGTAS METRO roadway conditions and vehicle passability" />
      <PhoneScreenshot className="project-phone-front" src="/projects/ligtas-metro/02-flood-radar-3d-mobile.png" alt="LIGTAS METRO 3D flood radar with an elevated bypass route" />
    </div>
  );
}

function ResetaPresentation() {
  return (
    <div className="project-art project-art-reseta">
      <div className="project-art-brand"><span className="project-art-rx" aria-hidden="true">Rx</span><span>ResetaPH</span></div>
      <PhoneScreenshot className="project-phone-back" src="/projects/resetaph/redesign-home.png" alt="Redesigned ResetaPH Android home screen with prescription scanning and quick actions" />
      <PhoneScreenshot className="project-phone-front" src="/projects/resetaph/redesign-welcome.png" alt="Redesigned ResetaPH welcome screen with illustrated medicine tiles" />
    </div>
  );
}
