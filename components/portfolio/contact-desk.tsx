"use client"
import { useEffect, useState, type FormEvent } from "react"
import { ArrowUp, ArrowUpRight, Clock3, FileText, Github, Linkedin, Mail, Pause, Play, Send } from "lucide-react"
import { profile } from "@/lib/portfolio-data"
import { useMotionPreferences } from "./motion-preferences"

const contacts = [
  { label: "Email", href: "mailto:" + profile.email, Icon: Mail },
  { label: "GitHub", href: profile.github, Icon: Github },
  { label: "LinkedIn", href: profile.linkedin, Icon: Linkedin },
  { label: "Resume", href: profile.resume, Icon: FileText },
]

function LocalTime() {
  const [clock, setClock] = useState("––:––")
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Casablanca", hour: "2-digit", minute: "2-digit" })
    const update = () => setClock(formatter.format(new Date()))
    update()
    const timer = window.setInterval(update, 15000)
    return () => window.clearInterval(timer)
  }, [])
  return <span className="time-chip"><Clock3 size={14} />Marrakech <b>{clock}</b></span>
}

export function ContactDesk() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")
  const { userPaused, toggleMotion, systemReducedMotion } = useMotionPreferences()
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === "sending") return
    const form = event.currentTarget
    setStatus("sending")
    try {
      const result = await fetch(form.action, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) })
      if (!result.ok) throw new Error("Delivery failed")
      form.reset()
      setStatus("sent")
    } catch { setStatus("error") }
  }
  return <>
    <section id="contact" className="section shell contact">
      <div className="reveal"><p className="eyebrow"><i />Contact</p>
        <h2>Let’s build something<br /><em>together.</em></h2>
        <p>I’m seeking a 2027 PFE internship in Java backend or software engineering.<br />Have a project or an opportunity in mind? I’d love to hear from you.</p>
        <div className="contact-links">{contacts.map(({ label, href, Icon }) => <a key={label} href={href} target={label === "Email" ? undefined : "_blank"} rel="noreferrer"><span><Icon size={20} /></span>{label}</a>)}</div>
        <LocalTime />
      </div>
      <details className="message-form"><summary>Send me a message <ArrowUpRight size={15} /></summary>
        <form action={"https://formspree.io/f/" + profile.formspreeId} method="POST" onSubmit={submit}>
          <fieldset disabled={status === "sending"}><label>Your name<input name="name" autoComplete="name" required /></label>
            <label>Email address<input type="email" name="email" autoComplete="email" required /></label>
            <label>Your message<textarea name="message" rows={4} required /></label>
            <button className="button primary" type="submit">{status === "sending" ? "Sending…" : "Send message"} <Send size={15} /></button>
          </fieldset>
          <p role="status">{status === "sent" ? "Message sent. Thanks for reaching out!" : status === "error" ? "Delivery failed. Please try again or email " + profile.email + "." : ""}</p>
        </form>
      </details>
    </section>
    <footer className="site-footer shell"><span>{profile.name}</span><div>
      {!systemReducedMotion && <button type="button" aria-pressed={userPaused} onClick={toggleMotion}>{userPaused ? <Play size={13} /> : <Pause size={13} />}{userPaused ? "Resume motion" : "Pause motion"}</button>}
      <a href="#home">Back to top <ArrowUp size={14} /></a>
    </div></footer>
  </>
}
