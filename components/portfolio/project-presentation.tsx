import Link from "next/link"
import { ArrowUpRight, FileText } from "lucide-react"
import type { Project } from "@/lib/portfolio-data"
import { projectSlug, projectNotes } from "@/lib/project-presentation"
import { getCaseStudy } from "@/lib/case-studies"
import { CaseStudyVisual } from "./case-study-visual"
import { BrowserPreview } from "./browser-preview"
import { TechStack } from "./tech-stack"
import { ProjectActions } from "./project-actions"

export function ProjectPresentation({ project }: { project: Project; fullPage?: boolean }) {
  const slug = projectSlug(project.title)
  const notes = projectNotes[slug]
  const study = getCaseStudy(slug)
  return <div className="project-presentation">
    {project.image && <BrowserPreview src={project.image} alt={project.title + " application screenshot"} label={project.title} sizes="(max-width: 1000px) 90vw, 960px" />}
    <section className="case-chapter reveal"><p className="case-chapter-label">Engineering focus</p><div><h2>{notes.focus}</h2><ul className="case-contribution-list">{notes.scope.map(item => <li key={item}>{item}</li>)}</ul></div></section>
    {study && <CaseStudyVisual study={study} />}
    <section className="case-chapter reveal"><p className="case-chapter-label">Built with</p><TechStack items={project.tech} /></section>
    <ProjectActions live={project.demoUrl} source={project.githubUrl} />
    <div className="case-resource-links">
      {study && <Link href={"/work/" + slug}><FileText size={15} /> Engineering case study <ArrowUpRight size={15} /></Link>}
      {project.reportUrl && <a href={project.reportUrl} target="_blank" rel="noreferrer">Project report <ArrowUpRight size={15} /></a>}
    </div>
  </div>
}
