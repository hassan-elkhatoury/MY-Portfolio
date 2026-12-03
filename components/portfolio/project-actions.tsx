import { ArrowUpRight, Github, Globe2 } from "lucide-react"

export function ProjectActions({ live, source }: { live?: string; source?: string }) {
  return <div className="project-actions">
    {[{ label: "View Live", href: live, Icon: Globe2, reason: "No public demo listed" },
      { label: "Source Code", href: source, Icon: Github, reason: "No public repository listed" }].map(({ label, href, Icon, reason }) =>
      href ? <a className="button small" key={label} href={href} target="_blank" rel="noreferrer"><Icon size={14} />{label}<ArrowUpRight size={12} /></a>
        : <span className="button small unavailable" key={label} aria-disabled="true" title={reason}><Icon size={14} />{label}<span className="sr-only"> — {reason}</span></span>
    )}
  </div>
}
