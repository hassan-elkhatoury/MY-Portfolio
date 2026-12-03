import Image from "next/image"
import { GraduationCap, Languages, MapPin } from "lucide-react"
import { profile } from "@/lib/portfolio-data"
import portrait from "@/public/images/hasan-portrait.webp"
import { SectionHeading } from "./section-heading"

export function PersonalStory() {
  return <section id="about" className="section shell about">
    <div><SectionHeading eyebrow="About me" title="Behind the code." />
      <div className="bio reveal">
        <p>I’m Hassan El Khatoury, a computer engineering student at ENSA Al Hoceima. I work in Java and Spring Boot, with a particular interest in how APIs, databases, and distributed systems fit together.</p>
        <p>I’ve built fleet-management software at Morocco’s Ministry of Economy and Finance and storefronts for MODEYA and Arabela Collection. I’m looking for a Java backend or software engineering PFE internship in 2027, with remote opportunities preferred.</p>
      </div>
      <dl className="bio-facts reveal">
        <div><dt><MapPin size={15} /> Location</dt><dd>{profile.location}</dd></div>
        <div><dt><Languages size={15} /> Languages</dt><dd>{profile.languages.map(item => item.language + " (" + item.level + ")").join(" · ")}</dd></div>
        <div><dt><GraduationCap size={15} /> Education</dt><dd>ENSA Al Hoceima · Class of 2027</dd></div>
      </dl>
    </div>
    <figure className="portrait-frame glass reveal"><Image src={portrait} placeholder="blur" alt="Hassan El Khatoury" sizes="(max-width: 700px) 80vw, 384px" /><figcaption><strong>{profile.name}</strong><span>{profile.title}</span></figcaption></figure>
  </section>
}
