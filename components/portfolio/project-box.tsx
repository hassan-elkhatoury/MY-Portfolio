"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowUpRight } from "lucide-react"
import { projects } from "@/lib/portfolio-data"
import { getProject, projectNotes, projectSlug } from "@/lib/project-presentation"
import { SectionHeading } from "./section-heading"
import { PortfolioImage } from "./portfolio-image"
import { TechStack } from "./tech-stack"
import { ProjectActions } from "./project-actions"

const categories = ["All", ...new Set(projects.map(project => project.category))]

export function ProjectBox() {
  const router = useRouter()
  const [filter, setFilter] = useState("All")
  useEffect(() => {
    function openBookmarkedProject() {
      const match = location.hash.match(/^#project\/([a-z0-9-]+)$/)
      if (match && getProject(match[1])) router.replace("/projects/" + match[1])
    }
    openBookmarkedProject()
    window.addEventListener("hashchange", openBookmarkedProject)
    return () => window.removeEventListener("hashchange", openBookmarkedProject)
  }, [router])
  const visible = projects.filter(project => filter === "All" || project.category === filter)
  return <section className="section shell" id="projects">
    <SectionHeading eyebrow="Project archive" title="More projects." />
    <div className="filters" role="group" aria-label="Filter projects">{categories.map(item =>
      <button type="button" key={item} aria-pressed={item === filter} onClick={() => setFilter(item)}>{item}{item === "All" && <small>{projects.length}</small>}</button>
    )}</div>
    <div className="archive-grid">{visible.map((project, index) => {
      const slug = projectSlug(project.title)
      const title = project.title.split(" — ")[0]
      return <article className="archive-card glass reveal" key={slug} style={{ animationDelay: (index % 3) * 100 + "ms" }}>
        <Link className="archive-thumb" href={"/projects/" + slug} aria-label={"Open " + title}>
          {project.image && <PortfolioImage src={project.image} alt={title + " application screenshot"} sizes="(max-width: 640px) 92vw, (max-width: 960px) 46vw, 380px" />}
        </Link>
        <div className="archive-body"><p className="micro">{project.category}</p>
          <h3><Link href={"/projects/" + slug}>{title}<ArrowUpRight size={17} /></Link></h3>
          <p>{projectNotes[slug].focus}</p>
          <TechStack items={project.tech.slice(0, 3)} />
          <ProjectActions live={project.demoUrl} source={project.githubUrl} />
        </div>
      </article>
    })}</div>
  </section>
}
