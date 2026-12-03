import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function NotFound() {
  return <main id="main-content" className="shell section lost pb-24">
    <p className="eyebrow">Error 404</p><h1>Page not found.</h1>
    <p>This portfolio page may have moved.</p>
    <Link href="/" className="button primary">Back to home <ArrowRight size={16} /></Link>
  </main>
}
