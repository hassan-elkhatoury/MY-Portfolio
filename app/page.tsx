import { FloatingNav } from "@/components/portfolio/floating-nav"
import { WorkspaceHero } from "@/components/portfolio/workspace-hero"
import { PersonalStory } from "@/components/portfolio/personal-story"
import { Journey } from "@/components/portfolio/journey"
import { ProjectBox } from "@/components/portfolio/project-box"
import { Credentials } from "@/components/portfolio/credentials"
import { Toolkit } from "@/components/portfolio/toolkit"
import { ContactDesk } from "@/components/portfolio/contact-desk"
import { SelectedWork } from "@/components/portfolio/selected-work"

export default function Home() {
  return <>
    <main id="main-content" className="portfolio-main pb-24" tabIndex={-1}>
      <WorkspaceHero />
      <SelectedWork />
      <ProjectBox />
      <Journey />
      <PersonalStory />
      <Credentials />
      <Toolkit />
      <ContactDesk />
    </main>
    <FloatingNav />
  </>
}
