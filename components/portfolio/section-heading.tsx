import type { ReactNode } from "react"

export function SectionHeading({ eyebrow, title, action }: { eyebrow: string; title: string; action?: ReactNode }) {
  return <header className="section-head reveal">
    <div><p className="eyebrow"><i aria-hidden="true" />{eyebrow}</p><h2>{title}</h2></div>
    {action}
  </header>
}
