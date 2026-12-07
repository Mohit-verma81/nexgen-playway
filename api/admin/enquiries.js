import { requireAdminSession } from '../_adminAuth.js'

// Server-side enquiry store (keeps parent contact details out of the public JS bundle).
// In production, connect to your Google Sheet Web App (doGet/doPost) or database.
let enquiriesStore = [
  {
    id: 'ENQ-1042',
    name: 'Ananya Verma',
    initials: 'AV',
    avatarIndex: 0,
    childAge: '2.5 yrs',
    phone: '98765 41203',
    program: 'Playgroup (1.5 - 2.5 years)',
    programShort: 'Playgroup',
    date: '07 Dec 2026',
    time: '10:15 AM',
    status: 'New',
    message: 'Looking for morning batch starting January. Interested in campus tour this week.',
    notes: '',
  },
  {
    id: 'ENQ-1041',
    name: 'Rohit Malhotra',
    initials: 'RM',
    avatarIndex: 1,
    childAge: '3.2 yrs',
    phone: '98140 22984',
    program: 'Nursery (3 - 4 years)',
    programShort: 'Nursery',
    date: '07 Dec 2026',
    time: '09:40 AM',
    status: 'New',
    message: 'Want to know fee structure and transport availability near Model Town.',
    notes: '',
  },
  {
    id: 'ENQ-1040',
    name: 'Priya Nair',
    initials: 'PN',
    avatarIndex: 2,
    childAge: '3.8 yrs',
    phone: '99155 77412',
    program: 'Nursery (3 - 4 years)',
    programShort: 'Nursery',
    date: '06 Dec 2026',
    time: '04:20 PM',
    status: 'Visit Scheduled',
    message: 'Booked school visit for Saturday 11:00 AM with both parents.',
    notes: 'Visit confirmed for Saturday 11 AM. Sonia ma’am to meet.',
  },
  {
    id: 'ENQ-1039',
    name: 'Vikramjit Gill',
    initials: 'VG',
    avatarIndex: 3,
    childAge: '4.5 yrs',
    phone: '98722 10455',
    program: 'LKG (4 - 5 years)',
    programShort: 'LKG',
    date: '06 Dec 2026',
    time: '01:05 PM',
    status: 'Contacted',
    message: 'Enquired about UKG/LKG phonics curriculum and mid-term admission.',
    notes: 'Shared brochure on WhatsApp.',
  },
  {
    id: 'ENQ-1038',
    name: 'Meera Kapoor',
    initials: 'MK',
    avatarIndex: 4,
    childAge: '2.1 yrs',
    phone: '98881 55390',
    program: 'Playgroup (1.5 - 2.5 years)',
    programShort: 'Playgroup',
    date: '05 Dec 2026',
    time: '03:50 PM',
    status: 'New',
    message: 'First-time preschool parent, asked about daycare extension till 3 PM.',
    notes: '',
  },
  {
    id: 'ENQ-1037',
    name: 'Siddharth Joshi',
    initials: 'SJ',
    avatarIndex: 5,
    childAge: '5.1 yrs',
    phone: '98150 66231',
    program: 'UKG (5 - 6 years)',
    programShort: 'UKG',
    date: '04 Dec 2026',
    time: '11:30 AM',
    status: 'Admitted',
    message: 'Completed admission form and submitted birth certificate.',
    notes: 'Admission confirmed for 2026-27 session.',
  },
]

const VALID_STATUSES = new Set(['New', 'Contacted', 'Visit Scheduled', 'Admitted', 'Closed'])

export default async function handler(req, res, env = process.env) {
  res.setHeader('Cache-Control', 'no-store')
  const user = requireAdminSession(req, res, env)
  if (!user) return

  if (req.method === 'GET') {
    return res.status(200).json({ ok: true, enquiries: enquiriesStore })
  }

  if (req.method === 'PATCH') {
    const { id, status, notes } = req.body || {}
    if (!id) {
      return res.status(400).json({ ok: false, error: 'Enquiry id is required.' })
    }

    const idx = enquiriesStore.findIndex((item) => item.id === id)
    if (idx === -1) {
      return res.status(404).json({ ok: false, error: 'Enquiry not found.' })
    }

    if (status !== undefined && !VALID_STATUSES.has(status)) {
      return res.status(400).json({ ok: false, error: 'Invalid status value.' })
    }

    const updated = {
      ...enquiriesStore[idx],
      ...(status !== undefined ? { status } : {}),
      ...(notes !== undefined ? { notes: String(notes) } : {}),
    }
    enquiriesStore[idx] = updated

    return res.status(200).json({ ok: true, enquiry: updated })
  }

  return res.status(405).json({ ok: false, error: 'Method not allowed' })
}
