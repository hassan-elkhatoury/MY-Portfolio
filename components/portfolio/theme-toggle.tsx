"use client"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

export function ThemeToggle() {
  const { setTheme } = useTheme()
  return <button className="theme-toggle" type="button" aria-label="Toggle light and dark theme"
    onClick={() => setTheme(document.documentElement.classList.contains("light") ? "dark" : "light")}>
    <Sun className="sun-icon" size={17} /><Moon className="moon-icon" size={17} />
  </button>
}
