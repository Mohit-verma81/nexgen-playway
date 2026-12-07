import {
  Sparkles,
  BookOpen,
  Image as ImageIcon,
  Video,
  Calendar,
  MessageSquare,
  Phone,
  ArrowRight,
  Upload,
} from 'lucide-react'

export default function DashboardPage({
  siteContent,
  searchQuery,
  onNavigate,
}) {
  const programsCount = siteContent?.programs?.length ?? 4
  const galleryCount = siteContent?.gallery?.length ?? 30
  const bubblesCount = siteContent?.videoBubbles?.length ?? 6
  const eventsCount = siteContent?.events?.length ?? 8
  const eventMediaCount =
    siteContent?.events?.reduce((sum, ev) => sum + (ev.photos?.length || 0), 0) ?? 0
  const videoStoriesCount = siteContent?.parentSpeak?.videoStories?.length ?? 4
  const quotesCount = siteContent?.parentSpeak?.testimonials?.length ?? 4
  const highlightsCount = siteContent?.hero?.highlights?.length ?? 5

  const totalMediaAssets =
    1 + programsCount + galleryCount + bubblesCount + eventMediaCount + videoStoriesCount * 2

  const todayLabel = new Intl.DateTimeFormat('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date())

  const sections = [
    {
      id: 'hero',
      title: 'Hero & Highlights',
      desc: 'Main hero banner photo, headline badge, subtitle & highlight pills',
      countLabel: `${highlightsCount} highlights · 1 banner photo`,
      icon: Sparkles,
      badgeBg: 'bg-[#FEF9C3] text-[#854D0E]',
    },
    {
      id: 'programs',
      title: 'Programs',
      desc: 'Playgroup, Nursery, LKG & UKG cards, photos, age groups & descriptions',
      countLabel: `${programsCount} active programs`,
      icon: BookOpen,
      badgeBg: 'bg-[#DBEAFE] text-[#1E40AF]',
    },
    {
      id: 'gallery',
      title: 'Campus Gallery',
      desc: 'Dual marquee strips of campus classrooms, activities & celebrations',
      countLabel: `${galleryCount} photos & videos`,
      icon: ImageIcon,
      badgeBg: 'bg-[#ECFCCB] text-[#3F6212]',
    },
    {
      id: 'video-bubbles',
      title: 'Video Bubbles',
      desc: 'Floating circular classroom reels in the Magical Moments section',
      countLabel: `${bubblesCount} video bubbles`,
      icon: Video,
      badgeBg: 'bg-[#EDE9FE] text-[#5B21B6]',
    },
    {
      id: 'events',
      title: 'Events & Celebrations',
      desc: 'Event cards and all festival/activity photos & videos inside each event',
      countLabel: `${eventsCount} events · ${eventMediaCount} media items`,
      icon: Calendar,
      badgeBg: 'bg-[#FFE4E6] text-[#BE123C]',
    },
    {
      id: 'parent-speak',
      title: 'Parent Speak',
      desc: 'Parent video stories, poster thumbnails & written quotes',
      countLabel: `${videoStoriesCount} videos · ${quotesCount} quotes`,
      icon: MessageSquare,
      badgeBg: 'bg-[#E0F2FE] text-[#0369A1]',
    },
    {
      id: 'settings',
      title: 'Contact & Site Settings',
      desc: 'Phone numbers, address, Instagram handle, WhatsApp & map links',
      countLabel: siteContent?.contact?.phone1 || '99143 00819',
      icon: Phone,
      badgeBg: 'bg-slate-100 text-[#334155]',
    },
  ]

  const filteredSections = sections.filter((s) => {
    if (!searchQuery.trim()) return true
    const q = searchQuery.toLowerCase()
    return (
      s.title.toLowerCase().includes(q) ||
      s.desc.toLowerCase().includes(q) ||
      s.countLabel.toLowerCase().includes(q)
    )
  })

  return (
    <div className="flex flex-col gap-7">
      {/* Greeting Heading */}
      <div className="flex flex-col gap-1">
        <h1 className="font-fredoka text-[28px] sm:text-[32px] font-semibold text-[#1E293B] leading-tight">
          Good morning, Sonia
        </h1>
        <p className="text-[15px] text-[#475569]">
          {todayLabel} · Manage all NexGen website photos, videos, and content from one place.
        </p>
        <div className="mt-2 h-1 w-14 rounded-full bg-[#FACC15]" />
      </div>

      {/* 4 Live CMS KPI Cards */}
      <section aria-label="Website content overview" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <button
          type="button"
          onClick={() => onNavigate('programs')}
          className="flex flex-col gap-3.5 rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:border-blue-300 transition cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-[#475569]">Active Programs</span>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DBEAFE] text-[#1E40AF]">
              <BookOpen size={20} />
            </span>
          </div>
          <div className="text-4xl font-semibold leading-none text-[#0F172A]">{programsCount}</div>
          <div className="text-[13px] text-[#475569]">Playgroup to UKG cards</div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('gallery')}
          className="flex flex-col gap-3.5 rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:border-blue-300 transition cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-[#475569]">Campus Gallery</span>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFCCB] text-[#3F6212]">
              <ImageIcon size={20} />
            </span>
          </div>
          <div className="text-4xl font-semibold leading-none text-[#0F172A]">{galleryCount}</div>
          <div className="text-[13px] text-[#475569]">Marquee photos &amp; videos</div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('video-bubbles')}
          className="flex flex-col gap-3.5 rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:border-blue-300 transition cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-[#475569]">Video Bubbles</span>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EDE9FE] text-[#5B21B6]">
              <Video size={20} />
            </span>
          </div>
          <div className="text-4xl font-semibold leading-none text-[#0F172A]">{bubblesCount}</div>
          <div className="text-[13px] text-[#475569]">Floating classroom reels</div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('events')}
          className="flex flex-col gap-3.5 rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:border-blue-300 transition cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-[#475569]">Total Media Assets</span>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF9C3] text-[#854D0E]">
              <Calendar size={20} />
            </span>
          </div>
          <div className="text-4xl font-semibold leading-none text-[#0F172A]">
            {totalMediaAssets}
          </div>
          <div className="text-[13px] text-[#475569]">Across {eventsCount} events &amp; stories</div>
        </button>
      </section>

      {/* Two Columns: Website Content Sections + Quick Actions & WhatsApp Info */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 items-start">
        <section
          aria-labelledby="nx-sections"
          className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <h2 id="nx-sections" className="text-lg font-semibold text-[#1E293B]">
                Website Content &amp; Media Manager
              </h2>
              <p className="text-xs text-[#536274] mt-0.5">
                Click any section below to upload new photos/videos or edit live text.
              </p>
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {filteredSections.length === 0 ? (
              <p className="py-8 text-center text-sm text-[#536274]">
                No website sections match your search.
              </p>
            ) : (
              filteredSections.map((sec) => {
                const Icon = sec.icon
                return (
                  <div
                    key={sec.id}
                    onClick={() => onNavigate(sec.id)}
                    className="flex flex-wrap items-center justify-between gap-3 py-3.5 px-2 rounded-xl hover:bg-[#F8FAFC] transition cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5 min-w-0 flex-1">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${sec.badgeBg}`}
                      >
                        <Icon size={18} />
                      </span>
                      <div className="min-w-0">
                        <div className="text-[15px] font-semibold text-[#0F172A]">
                          {sec.title}
                        </div>
                        <div className="text-xs text-[#536274] truncate">{sec.desc}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="hidden sm:inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-[#334155]">
                        {sec.countLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#1E40AF]">
                        <span>Edit</span>
                        <ArrowRight size={13} />
                      </span>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </section>

        {/* Right Column: Quick Actions + WhatsApp Enquiry Flow */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
            <h2 className="text-lg font-semibold text-[#1E293B]">Quick Actions</h2>
            <div className="mt-3.5 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate('hero')}
                className="flex min-h-[44px] w-full items-center gap-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] px-4 text-sm font-medium text-white transition cursor-pointer"
              >
                <Sparkles size={17} />
                <span>Change Hero Photo</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="flex min-h-[44px] w-full items-center gap-2.5 rounded-xl border border-slate-300 bg-white px-4 text-sm font-medium text-[#1E293B] hover:bg-[#EFF6FF] transition cursor-pointer"
              >
                <Upload size={17} />
                <span>Upload Gallery Photos</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('video-bubbles')}
                className="flex min-h-[44px] w-full items-center gap-2.5 rounded-xl border border-slate-300 bg-white px-4 text-sm font-medium text-[#1E293B] hover:bg-[#EFF6FF] transition cursor-pointer"
              >
                <Video size={17} />
                <span>Update Video Bubbles</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('events')}
                className="flex min-h-[44px] w-full items-center gap-2.5 rounded-xl border border-slate-300 bg-white px-4 text-sm font-medium text-[#1E293B] hover:bg-[#EFF6FF] transition cursor-pointer"
              >
                <Calendar size={17} />
                <span>Manage Events Media</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
