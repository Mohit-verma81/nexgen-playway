import { useEffect, useState } from 'react'
import {
  LayoutGrid,
  Sparkles,
  BookOpen,
  Image as ImageIcon,
  Video,
  Calendar,
  MessageSquare,
  Phone,
  ShieldCheck,
  Search,
  ExternalLink,
  Menu,
  X,
  LogOut,
} from 'lucide-react'
import AdminLogin from './components/AdminLogin.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import ContentCrudPage from './pages/ContentCrudPages.jsx'

const NAV_GROUPS = [
  {
    group: 'Overview',
    items: [{ id: 'dashboard', label: 'Dashboard', icon: LayoutGrid, dot: true }],
  },
  {
    group: 'Website Content',
    items: [
      { id: 'hero', label: 'Hero & Highlights', icon: Sparkles },
      { id: 'programs', label: 'Programs', icon: BookOpen },
      { id: 'gallery', label: 'Campus Gallery', icon: ImageIcon },
      { id: 'video-bubbles', label: 'Video Bubbles', icon: Video },
      { id: 'events', label: 'Events & Celebrations', icon: Calendar },
      { id: 'parent-speak', label: 'Parent Speak', icon: MessageSquare },
    ],
  },
  {
    group: 'Settings',
    items: [
      { id: 'settings', label: 'Contact & Site Settings', icon: Phone },
      { id: 'users', label: 'Users, Roles & Activity', icon: ShieldCheck },
    ],
  },
]

const PAGE_FROM_PATH = (pathname, basePath) => {
  const rest = pathname.slice(basePath.length).replace(/^\/+|\/+$/g, '')
  if (!rest || rest === 'enquiries') return 'dashboard'
  return rest
}

export default function AdminApp({ basePath = '/v1/internal-admin-k7x2' }) {
  const [user, setUser] = useState(null)
  const [checkingSession, setCheckingSession] = useState(true)
  const [page, setPage] = useState(() =>
    PAGE_FROM_PATH(window.location.pathname, basePath)
  )
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [siteContent, setSiteContent] = useState(null)
  const [loadingContent, setLoadingContent] = useState(false)
  const [savingContent, setSavingContent] = useState(false)
  const [toast, setToast] = useState('')

  // Inject noindex meta tag & restore normal scrollbar while inside Admin
  useEffect(() => {
    const prevTitle = document.title
    document.title = 'NexGen Admin Dashboard'

    let meta = document.querySelector('meta[name="robots"]')
    const createdMeta = !meta
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'robots'
      document.head.appendChild(meta)
    }
    const prevContent = meta.content
    meta.content = 'noindex, nofollow'

    const onPopState = () => {
      setPage(PAGE_FROM_PATH(window.location.pathname, basePath))
    }
    window.addEventListener('popstate', onPopState)

    return () => {
      document.title = prevTitle
      if (createdMeta && meta.parentNode) {
        meta.parentNode.removeChild(meta)
      } else if (meta) {
        meta.content = prevContent
      }
      window.removeEventListener('popstate', onPopState)
    }
  }, [basePath])

  // Verify active HttpOnly session cookie on mount
  useEffect(() => {
    let active = true
    fetch('/api/admin/session', { credentials: 'include' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.ok && data.user) {
          setUser(data.user)
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setCheckingSession(false)
      })
    return () => {
      active = false
    }
  }, [])

  // Fetch protected CMS site content once authenticated
  useEffect(() => {
    if (!user) {
      setSiteContent(null)
      return
    }
    let active = true
    setLoadingContent(true)

    fetch('/api/admin/content', { credentials: 'include' })
      .then(async (contentRes) => {
        if (contentRes.status === 401) {
          if (active) setUser(null)
          return null
        }
        return contentRes.json().catch(() => null)
      })
      .then((contentData) => {
        if (active && contentData?.ok && contentData.content) {
          setSiteContent(contentData.content)
        }
      })
      .catch(() => {
        if (active) showToast('Could not load website content from server')
      })
      .finally(() => {
        if (active) setLoadingContent(false)
      })
    return () => {
      active = false
    }
  }, [user])

  const showToast = (msg) => {
    setToast(msg)
    clearTimeout(window.__nlhAdminToast)
    window.__nlhAdminToast = setTimeout(() => setToast(''), 2800)
  }

  const navigate = (nextPage) => {
    setPage(nextPage)
    setMobileNavOpen(false)
    const targetUrl = nextPage === 'dashboard' ? basePath : `${basePath}/${nextPage}`
    if (window.location.pathname !== targetUrl) {
      window.history.pushState({}, '', targetUrl)
    }
  }

  const handleSaveSection = async (section, data) => {
    setSavingContent(true)
    try {
      const res = await fetch('/api/admin/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ section, data }),
      })
      if (res.status === 401) {
        setUser(null)
        return
      }
      const resData = await res.json().catch(() => null)
      if (!res.ok || !resData?.ok) {
        showToast(resData?.error || 'Failed to save changes')
        return
      }
      setSiteContent(resData.content)
      showToast('Website changes saved and published!')
    } catch {
      showToast('Network error saving changes')
    } finally {
      setSavingContent(false)
    }
  }

  const handleResetSection = async (section) => {
    setSavingContent(true)
    try {
      const res = await fetch('/api/admin/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ action: 'reset', section }),
      })
      const resData = await res.json().catch(() => null)
      if (res.ok && resData?.ok) {
        setSiteContent(resData.content)
        showToast('Section reset to default content')
      } else {
        showToast(resData?.error || 'Failed to reset section')
      }
    } catch {
      showToast('Network error resetting section')
    } finally {
      setSavingContent(false)
    }
  }

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/logout', { method: 'POST', credentials: 'include' })
    } catch {
      // Clear local state regardless
    }
    setSiteContent(null)
    setUser(null)
  }

  if (checkingSession) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6 font-sans text-sm text-[#536274]">
        Checking staff session...
      </div>
    )
  }

  if (!user) {
    return <AdminLogin onLogin={(u) => setUser(u)} />
  }

  const sidebarContent = (
    <div className="flex h-full flex-col gap-5 bg-white px-4 py-6">
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-3">
          <img
            src="/assets/logo/logo.png"
            alt="NexGen"
            className="h-10 w-10 rounded-xl border border-slate-100 bg-white object-contain p-1"
          />
          <div className="flex flex-col leading-tight">
            <span className="font-fredoka text-xl font-semibold text-[#1E293B]">NexGen</span>
            <span className="text-xs text-[#536274]">Admin Panel</span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobileNavOpen(false)}
          aria-label="Close menu"
          className="lg:hidden flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
        >
          <X size={18} />
        </button>
      </div>

      <nav aria-label="Main" className="flex flex-1 flex-col gap-5 overflow-y-auto">
        {NAV_GROUPS.map((grp) => (
          <div key={grp.group} className="flex flex-col gap-1">
            <span className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#536274]">
              {grp.group}
            </span>
            {grp.items.map((item) => {
              const Icon = item.icon
              const active = page === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex min-h-[42px] items-center gap-3 rounded-xl px-3 text-left text-sm transition cursor-pointer ${
                    active
                      ? 'bg-[#2563EB] font-semibold text-white'
                      : 'font-medium text-[#334155] hover:bg-[#EFF6FF]'
                  }`}
                >
                  <Icon size={19} className="shrink-0" />
                  <span className="flex-1 truncate">{item.label}</span>
                  {item.dot && active && <span className="h-1.5 w-1.5 rounded-full bg-[#FACC15]" />}
                </button>
              )
            })}
          </div>
        ))}
      </nav>

      <button
        type="button"
        onClick={handleLogout}
        className="flex items-center gap-2.5 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-medium text-[#475569] hover:bg-slate-50 cursor-pointer"
      >
        <LogOut size={16} />
        <span>Sign Out</span>
      </button>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans flex">
      {/* Restore native scrollbar & cursor inside Admin */}
      <style>{`
        html { scrollbar-width: auto !important; }
        html::-webkit-scrollbar, body::-webkit-scrollbar { display: block !important; width: 8px !important; }
        html::-webkit-scrollbar-thumb { background: #CBD5E1; border-radius: 999px; }
        body, a, button, select { cursor: auto !important; }
        a, button, select { cursor: pointer !important; }
      `}</style>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[264px] shrink-0 border-r border-slate-200 bg-white">
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={() => setMobileNavOpen(false)}
          />
          <div className="relative z-10 w-72 max-w-[85vw] h-full shadow-xl">{sidebarContent}</div>
        </div>
      )}

      {/* Main Content */}
      <main className="min-w-0 flex-1 px-4 py-5 sm:px-8 sm:py-6 pb-14">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-7">
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-1 items-center gap-2.5 min-w-[240px] max-w-[460px]">
              <button
                type="button"
                onClick={() => setMobileNavOpen(true)}
                aria-label="Open navigation"
                className="lg:hidden flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-300 bg-white text-[#1E293B]"
              >
                <Menu size={20} />
              </button>

              <div className="relative flex-1">
                <Search
                  size={18}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#536274]"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search website sections, programs, events..."
                  className="h-11 w-full rounded-xl border border-slate-300 bg-white pl-10 pr-3.5 text-sm text-[#0F172A] outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#93C5FD]/40"
                />
              </div>
            </div>

            <div className="flex items-center gap-2.5 flex-wrap">
              <a
                href="https://nexgenpreschool.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-medium text-[#1E293B] hover:bg-[#EFF6FF] transition"
              >
                <span>View Live Site</span>
                <ExternalLink size={15} />
              </a>

              <button
                type="button"
                onClick={() => showToast(`Signed in as ${user.name} (${user.role})`)}
                className="flex min-h-[44px] items-center gap-2.5 rounded-full border border-slate-300 bg-white pl-1.5 pr-3.5 cursor-pointer"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1E40AF] text-xs font-semibold text-white">
                  {user.initials}
                </span>
                <span className="hidden sm:flex flex-col items-start leading-tight">
                  <span className="text-[13px] font-semibold text-[#0F172A]">{user.name}</span>
                  <span className="text-[11px] text-[#536274]">{user.role}</span>
                </span>
              </button>
            </div>
          </div>

          {/* Active Page */}
          {loadingContent && !siteContent && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-[#536274]">
              Loading website content...
            </div>
          )}

          {page === 'dashboard' && (
            <DashboardPage
              siteContent={siteContent}
              searchQuery={searchQuery}
              onNavigate={navigate}
            />
          )}

          {page !== 'dashboard' && (
            <ContentCrudPage
              sectionId={page}
              siteContent={siteContent}
              saving={savingContent}
              onSaveSection={handleSaveSection}
              onResetSection={handleResetSection}
              onToast={showToast}
            />
          )}
        </div>
      </main>

      {/* Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 max-w-[calc(100%-32px)] rounded-xl bg-[#0F172A] px-4 py-3 text-sm text-white shadow-xl"
        >
          {toast}
        </div>
      )}
    </div>
  )
}
