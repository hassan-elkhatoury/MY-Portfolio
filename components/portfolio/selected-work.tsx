import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { caseStudies } from "@/lib/case-studies"
import { SectionHeading } from "./section-heading"
import { BrowserPreview } from "./browser-preview"
import { CaseStudyVisual } from "./case-study-visual"
import { TechStack } from "./tech-stack"
import { ProjectActions } from "./project-actions"

export function SelectedWork() {
  return <section id="selected-work" className="section shell">
    <SectionHeading eyebrow="Case studies" title="Selected work." action={<a className="text-link" href="#projects">All projects <ArrowUpRight size={16} /></a>} />
    <div className="featured-list">{caseStudies.map(study => <article className="feature-card glass reveal" key={study.slug}>
      <div className="feature-preview">
        {study.image ? <Link href={"/work/" + study.slug} aria-label={"Read the " + study.projectTitle + " case study"}>
          <BrowserPreview src={study.image.src} alt={study.image.alt} label={study.slug === "modeya" ? "modeya.page" : "InterviewAI"} desktop={study.slug === "interview-ai"} sizes="(max-width: 800px) 88vw, 560px" />
        </Link> : <CaseStudyVisual study={study} compact />}
      </div>
      <div className="feature-body"><p className="micro">{study.eyebrow}</p>
        <h3><Link href={"/work/" + study.slug}>{study.projectTitle}</Link></h3>
        <p>{study.summary}</p><TechStack items={study.stack.slice(0, 4)} />
        <Link className="read-case" href={"/work/" + study.slug}>Read case study <ArrowRight size={15} /></Link>
        <ProjectActions live={study.demoUrl} source={study.sourceUrl} />
      </div>
    </article>)}</div>
  </section>
}
