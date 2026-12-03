import { ArrowUpRight, FileText } from "lucide-react"
import { certifications, type Certification } from "@/lib/portfolio-data"
import { SectionHeading } from "./section-heading"
import { PortfolioImage } from "./portfolio-image"

function Credential({ cert, index }: { cert: Certification; index: number }) {
  const id = cert.credentialId ?? cert.verifyUrl?.split("/").filter(Boolean).at(-1)
  return <article className="credential glass reveal" style={{ animationDelay: index % 3 * 100 + "ms" }}>
    <div className="issuer"><span className="issuer-mark"><PortfolioImage src={cert.logo} alt="" width={48} height={48} sizes="48px" /></span><span>{cert.issuer}</span></div>
    <h3>{cert.title}</h3><p className="credential-date">{[cert.issued, cert.expires && "Expires " + cert.expires].filter(Boolean).join(" · ")}</p>
    {id && <p className="credential-id">ID {id}</p>}
    <div className="credential-links">{cert.verifyUrl && <a href={cert.verifyUrl} target="_blank" rel="noreferrer">Verify <ArrowUpRight size={14} /></a>}
    {cert.pdfFile && <a href={cert.pdfFile} target="_blank" rel="noreferrer" aria-label={cert.title + " certificate PDF"}><FileText size={14} />PDF</a>}</div>
  </article>
}

export function Credentials() {
  return <section id="certifications" className="section shell">
    <SectionHeading eyebrow="Certifications" title="Credentials." />
    <div className="credential-grid">{certifications.slice(0, 3).map((cert, index) => <Credential key={cert.title} cert={cert} index={index} />)}</div>
    <details className="more-credentials"><summary>Additional credentials <span>{certifications.length - 3}</span></summary>
      <div className="credential-grid">{certifications.slice(3).map((cert, index) => <Credential key={cert.title} cert={cert} index={index} />)}</div>
    </details>
  </section>
}
