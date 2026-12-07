import { createContext, useContext, useEffect, useState } from 'react'
import { DEFAULT_SITE_CONTENT } from '../data/defaultSiteContent.js'

const SiteContentContext = createContext(DEFAULT_SITE_CONTENT)

export function SiteContentProvider({ children }) {
  const [content, setContent] = useState(DEFAULT_SITE_CONTENT)

  useEffect(() => {
    let active = true
    fetch('/api/content')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.ok && data.content) {
          setContent(data.content)
        }
      })
      .catch(() => {
        // Keep DEFAULT_SITE_CONTENT if offline or API unavailable
      })
    return () => {
      active = false
    }
  }, [])

  return (
    <SiteContentContext.Provider value={content}>
      {children}
    </SiteContentContext.Provider>
  )
}

export function useSiteContent() {
  return useContext(SiteContentContext)
}
