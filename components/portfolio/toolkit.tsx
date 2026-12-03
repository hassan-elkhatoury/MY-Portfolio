"use client"
import { useRef, useState } from "react"
import Link from "next/link"
import { ArrowUpRight, X } from "lucide-react"
import { skillGroups } from "@/lib/portfolio-data"
import { skillEvidence } from "@/lib/skill-evidence"
import { SectionHeading } from "./section-heading"
import { TechMark } from "./tech-stack"

export function Toolkit() {
  const [selection, setSelection] = useState<{ name: string; group: number } | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const evidence = selection && skillEvidence(selection.name, selection.group)
  return <section id="skills" className="section shell">
    <SectionHeading eyebrow="Technologies" title="My toolkit." />
    <div className="skill-grid">{skillGroups.map((group, index) => <article className="skill-group glass reveal" key={group.title} style={{ animationDelay: (index % 2) * 100 + "ms" }}>
      <h3>{group.title}</h3>
      <div className="skill-chips">{group.skills.map(name => <button type="button" key={name} aria-haspopup="dialog"
        onClick={() => { setSelection({ name, group: index }); dialog.current?.showModal() }}><TechMark name={name} />{name}</button>)}</div>
    </article>)}</div>
    <dialog ref={dialog} className="skill-dialog" aria-labelledby="skill-dialog-title" onClick={event => { if (event.target === dialog.current) dialog.current.close() }}>
      <div className="skill-dialog-inner"><form method="dialog"><button className="icon-button" aria-label="Close skill details"><X size={18} /></button></form>
        {selection && evidence && <><p className="eyebrow">{skillGroups[selection.group].title}</p><h3 id="skill-dialog-title">{selection.name}</h3>
          <p>{evidence.description}</p>
          {evidence.related.length > 0 && <ul>{evidence.related.map(project => <li key={project.href}><Link href={project.href}>{project.title} <ArrowUpRight size={14} /></Link></li>)}</ul>}
        </>}
      </div>
    </dialog>
  </section>
}
