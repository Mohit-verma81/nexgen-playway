import { PROGRAMS, CONTACT, GALLERY_IMAGES } from '../../data/index.js'
import { CheckCircle2, Image as ImageIcon, Phone, MapPin, Instagram, Shield } from 'lucide-react'

const SECTION_META = {
  hero: {
    title: 'Hero & Highlights',
    subtitle: 'Manage the main headline, tagline, hero photo, and 5 highlight badges.',
  },
  programs: {
    title: 'Programs (Playgroup – UKG)',
    subtitle: 'Edit age groups, descriptions, and 4:3 program photos shown on the homepage.',
  },
  gallery: {
    title: 'Campus Gallery',
    subtitle: `${GALLERY_IMAGES.length} landscape photos currently live in the 2-row marquee.`,
  },
  'video-bubbles': {
    title: 'Video Bubbles',
    subtitle: 'Manage the 6 floating video moments in VideoMomentsSection.',
  },
  events: {
    title: 'Events & Celebrations',
    subtitle: 'Create, draft, and publish school event galleries and reels.',
  },
  'parent-speak': {
    title: 'Parent Speak & Video Stories',
    subtitle: 'Approve parent testimonials and manage the 4 vertical parent story reels.',
  },
  settings: {
    title: 'Contact & Site Settings',
    subtitle: 'Live contact details, WhatsApp API status, and campus address.',
  },
  users: {
    title: 'Users, Roles & Activity',
    subtitle: 'Owner-only access control and staff audit trail.',
  },
}

export default function ContentPlaceholderPage({ sectionId, onToast }) {
  const meta = SECTION_META[sectionId] || SECTION_META.hero

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-fredoka text-[28px] font-semibold text-[#1E293B]">{meta.title}</h1>
          <p className="text-sm text-[#475569]">{meta.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={() => onToast(`${meta.title} changes saved (preview mode)`)}
          className="h-10 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] px-4 text-sm font-semibold text-white transition cursor-pointer"
        >
          Save Changes
        </button>
      </div>

      {sectionId === 'programs' && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {PROGRAMS.map((p) => (
            <div key={p.id} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4">
              <img
                src={p.image}
                alt={p.title}
                className="h-20 w-24 shrink-0 rounded-xl object-cover object-top border border-slate-100"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-[#0F172A]">{p.title}</h3>
                  <span className="rounded-full bg-[#EFF6FF] px-2 py-0.5 text-[11px] font-semibold text-[#1E40AF]">
                    {p.age}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#475569] line-clamp-2">{p.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {sectionId === 'settings' && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
            <h2 className="text-base font-semibold text-[#1E293B]">Campus Contact Details</h2>
            <p className="flex items-start gap-2.5 text-sm text-[#334155]">
              <MapPin size={16} className="mt-0.5 shrink-0 text-[#2563EB]" />
              <span>{CONTACT.address}</span>
            </p>
            <p className="flex items-center gap-2.5 text-sm text-[#334155]">
              <Phone size={16} className="shrink-0 text-[#2563EB]" />
              <span>{CONTACT.phone1} · {CONTACT.phone2}</span>
            </p>
            <p className="flex items-center gap-2.5 text-sm text-[#334155]">
              <Instagram size={16} className="shrink-0 text-[#2563EB]" />
              <span>{CONTACT.instagramHandle}</span>
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
            <h2 className="text-base font-semibold text-[#1E293B]">WhatsApp API Integration</h2>
            <div className="flex items-center gap-2 rounded-xl bg-[#ECFCCB] px-3 py-2 text-xs font-semibold text-[#3F6212]">
              <CheckCircle2 size={15} />
              <span>Karvatech Meta API Active (`/api/send-whatsapp`)</span>
            </div>
            <p className="text-xs text-[#475569]">
              Template: <strong>admission_reminder_</strong> (`en_GB`) · Receiver: <strong>919555810208</strong>
            </p>
          </div>
        </div>
      )}

      {sectionId !== 'programs' && sectionId !== 'settings' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#2563EB]">
            {sectionId === 'users' ? <Shield size={22} /> : <ImageIcon size={22} />}
          </div>
          <h2 className="text-base font-semibold text-[#1E293B]">
            {meta.title} Editor Ready for Phase 2
          </h2>
          <p className="mx-auto mt-1 max-w-md text-xs text-[#536274]">
            This module is mapped in the navigation and ready to connect to your database &amp; media storage in Phase 2.
          </p>
        </div>
      )}
    </div>
  )
}
