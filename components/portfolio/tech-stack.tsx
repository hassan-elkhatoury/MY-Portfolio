import { Code2 } from "lucide-react"
import { skillAppearance } from "@/lib/toolkit-skills"

export function TechMark({ name }: { name: string }) {
  const base = name.replace(/\s*\d+(?:\.\d+)*$/, "")
  const { logo } = skillAppearance(base === "Gemini" ? "Google Gemini" : base)
  return logo ? <span aria-hidden="true" className="tech-mark" style={{ maskImage: "url(" + logo + ")" }} /> : <Code2 size={15} aria-hidden="true" />
}

export function TechStack({ items }: { items: string[] }) {
  return <ul className="tech-pills" aria-label="Technology stack">
    {items.map(item => <li key={item}><TechMark name={item} />{item}</li>)}
  </ul>
}
