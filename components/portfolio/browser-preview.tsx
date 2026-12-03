import { AppWindow, Globe2 } from "lucide-react"
import { PortfolioImage } from "./portfolio-image"

export function BrowserPreview({ src, alt, label, desktop = false, sizes }: {
  src: string; alt: string; label: string; desktop?: boolean; sizes: string
}) {
  const Icon = desktop ? AppWindow : Globe2
  return <div className="browser-frame">
    <div className="browser-bar" aria-hidden="true"><span className="browser-dots"><i /><i /><i /></span><span><Icon size={11} />{label}</span></div>
    <PortfolioImage src={src} alt={alt} sizes={sizes} />
  </div>
}
