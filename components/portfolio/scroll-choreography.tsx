"use client"
import { useEffect } from "react"
import { usePathname } from "next/navigation"

export function ScrollChoreography() {
  const path = usePathname()
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add("in-view")
        observer.unobserve(entry.target)
      }
    }, { threshold: 0.1 })
    function register(root: Element | Document) {
      for (const element of root.querySelectorAll(".reveal:not(.in-view)")) observer.observe(element)
      if (root instanceof Element && root.matches(".reveal:not(.in-view)")) observer.observe(root)
    }
    register(document)
    const updates = new MutationObserver(records => {
      records.forEach(record => record.addedNodes.forEach(node => { if (node instanceof Element) register(node) }))
    })
    updates.observe(document.body, { childList: true, subtree: true })
    return () => { updates.disconnect(); observer.disconnect() }
  }, [path])
  return null
}
