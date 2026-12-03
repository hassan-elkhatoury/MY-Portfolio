"use client"
import { ArrowUpRight, BriefcaseBusiness, Home, Mail, Route, UserRound } from "lucide-react"
import { pageSections, useActiveSection } from "@/hooks/use-active-section"
import { profile } from "@/lib/portfolio-data"

const links = [
  { name: "Home", id: "home", Icon: Home },
  { name: "Work", id: "selected-work", Icon: BriefcaseBusiness },
  { name: "Journey", id: "journey", Icon: Route },
  { name: "About", id: "about", Icon: UserRound },
  { name: "Contact", id: "contact", Icon: Mail },
]

export function FloatingNav() {
  const section = useActiveSection()
  const active = pageSections.find(item => item.id === section)?.tab
  return <nav className="dock" aria-label="Main navigation">
    {links.map(({ name, id, Icon }) => <a key={id} href={"#" + id} className="dock-link" aria-label={name} aria-current={active === id ? "location" : undefined} title={name}>
      <Icon size={15} /><span>{name}</span>
    </a>)}
    <span className="dock-separator" aria-hidden="true" />
    <a className="dock-resume" href={profile.resume} target="_blank" rel="noreferrer">Resume <ArrowUpRight size={14} /></a>
  </nav>
}
