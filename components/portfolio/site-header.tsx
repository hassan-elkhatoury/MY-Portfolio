import Image from "next/image"
import Link from "next/link"
import { profile } from "@/lib/portfolio-data"
import { ThemeToggle } from "./theme-toggle"

export function SiteHeader() {
  return <header className="site-header shell">
    <Link className="brand" href="/" aria-label={profile.name + ", home"}>
      <Image src="/icon.svg" width={40} height={40} alt="" />
      <span>{profile.name}<small>{profile.title}</small></span>
    </Link>
    <div className="header-tools">
      <Link className="availability" href="/#contact"><i aria-hidden="true" />Seeking PFE 2027</Link>
      <span className="header-rule" aria-hidden="true" /><ThemeToggle />
    </div>
  </header>
}
