import { useEffect } from 'react'
import { profile } from '../content/profile'

interface SeoProps {
  title: string
  description?: string
}

const DEFAULT_DESC =
  'Nagisa Dozono — Frontend Engineer (React / TypeScript / Vite). An interactive frontend engineering showcase.'

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

/**
 * Per-route document metadata. This is a client-rendered SPA, so the crawlable
 * baseline lives in index.html; this keeps the tab title, description and
 * social cards in sync as the user navigates.
 */
export function Seo({ title, description = DEFAULT_DESC }: SeoProps) {
  useEffect(() => {
    const full = `${title} · ${profile.name}`
    document.title = full
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', full)
    setMeta('property', 'og:description', description)
    setMeta('name', 'twitter:title', full)
    setMeta('name', 'twitter:description', description)
  }, [title, description])

  return null
}
