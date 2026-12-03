"use client"
import { useState } from "react"
import { ChevronDown, MapPin } from "lucide-react"
import { education, experiences, certifications } from "@/lib/portfolio-data"
import { SectionHeading } from "./section-heading"

const [school, highSchool] = education
const [java17, java11, cloud] = certifications
const milestones = [
  { year: "2027", role: "Graduation & PFE internship", organization: "ENSA Al Hoceima", date: "Expected 2027", location: school.location, details: [school.degree, "Seeking a PFE internship in Java backend development or software engineering."] },
  ...experiences.slice(0, 2).map(item => ({ year: "2026", role: item.title, organization: item.company, date: item.period, location: item.location, details: item.responsibilities })),
  { year: "2026", role: "Java SE 11 & 17 Developer", organization: "Oracle Certified Professional", date: java17.issued, location: "Oracle University", details: [java17.title, java11.title] },
  { year: "2025", role: "Cloud Infrastructure Foundations", organization: cloud.issuer, date: cloud.issued, location: "Oracle University", details: [cloud.title, "Valid through " + cloud.expires] },
  { year: "2025", role: experiences[2].title, organization: experiences[2].company, date: experiences[2].period, location: experiences[2].location, details: experiences[2].responsibilities },
  { year: "2024", role: "Computer science engineering cycle", organization: "ENSA Al Hoceima", date: "2024 – 2027", location: school.location, details: school.focus ?? [] },
  { year: "2022", role: "Preparatory classes", organization: "ENSA Al Hoceima", date: "2022 – 2024", location: school.location, details: [highSchool.degree, "Started the preparatory cycle at ENSAH in 2022."] },
]

export function Journey() {
  const [active, setActive] = useState<number | null>(1)
  return <section className="section shell journey" id="journey">
    <div className="journey-intro"><SectionHeading eyebrow="Experience & education" title="My journey." /></div>
    <ol className="timeline">{milestones.map((item, index) => <li key={item.role} className={"reveal" + (active === index ? " active" : "")}>
      <article className="milestone glass">
        <h3><button type="button" onClick={() => setActive(active === index ? null : index)} aria-expanded={index === active} aria-controls={"milestone-" + index}>
          <span className="year">{item.year}</span><span className="milestone-name">{item.role}<small>{item.organization}</small></span><ChevronDown size={16} />
        </button></h3>
        <div id={"milestone-" + index} hidden={active !== index} className="milestone-details">
          <p className="date-place"><MapPin size={13} />{item.location} · {item.date}</p>
          <ul>{item.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
        </div>
      </article>
    </li>)}</ol>
  </section>
}
