import Image from "next/image"
import { ArrowDown, ArrowRight, Mail, MapPin } from "lucide-react"
import portrait from "@/public/images/hassan-profile-photo.jpg"
import mesh from "@/public/images/flux-mesh.webp"
import { TechMark } from "./tech-stack"

export function WorkspaceHero() {
  return <section id="home" className="hero" aria-labelledby="hero-title">
    <div className="hero-stage shell">
      <div className="hero-art" aria-hidden="true">
        <div className="art-grid" />
        <Image src={mesh} alt="" sizes="(max-width: 700px) 88vw, 640px" placeholder="blur" className="mesh" />
        <i className="register nw" /><i className="register ne" /><i className="register sw" /><i className="register se" />
      </div>
      <div className="hero-copy">
        <div className="greeting"><span className="avatar hero-step"><Image src={portrait} placeholder="blur" alt="Hassan El Khatoury" width={42} height={42} sizes="42px" /></span><span className="hero-step step-1">Hey, I’m Hassan<span className="greeting-dot">.</span></span></div>
        <h1 id="hero-title" className="hero-step step-2"><span>Building systems</span><br /><em>that just work.</em></h1>
        <p className="hero-intro hero-step step-3">I’m a <strong>Java backend engineer</strong> building reliable APIs, distributed systems, and the software behind them.</p>
        <div className="hero-actions hero-step step-4">
          <a className="button primary" href="#selected-work">Explore my work <ArrowRight size={17} /></a>
          <a className="button" href="#contact"><Mail size={16} /> Get in touch</a>
        </div>
      </div>
    </div>
    <div className="hero-foot shell">
      <div className="hero-stack"><span className="micro">Core stack</span>
        {["Java", "Spring Boot", "PostgreSQL", "Docker"].map(name => <span key={name}><TechMark name={name} />{name}</span>)}
      </div>
      <span className="location"><MapPin size={14} /> Marrakech, Morocco</span>
      <a className="scroll-cue" href="#selected-work" aria-label="Scroll to selected work"><ArrowDown size={15} /></a>
    </div>
  </section>
}
