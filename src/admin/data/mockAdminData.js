export const INITIAL_ENQUIRIES = [
  {
    id: 'enq-1',
    name: 'Simran Kaur',
    program: 'Playgroup (2 – 3 years)',
    shortProgram: 'Playgroup',
    message: 'Want to know the fee structure and school timings.',
    time: '12 mins ago',
    date: '07 Dec 2026',
    status: 'New',
    phone: '98760 12345',
    notes: '',
  },
  {
    id: 'enq-2',
    name: 'Amit Verma',
    program: 'LKG (4 – 5 years)',
    shortProgram: 'LKG',
    message: 'Can we visit the campus this Saturday?',
    time: '48 mins ago',
    date: '07 Dec 2026',
    status: 'New',
    phone: '98760 23456',
    notes: '',
  },
  {
    id: 'enq-3',
    name: 'Rohan Sharma',
    program: 'Nursery (3 – 4 years)',
    shortProgram: 'Nursery',
    message: 'Looking for admission in the April session. Is transport available?',
    time: '2 hours ago',
    date: '07 Dec 2026',
    status: 'Visit Scheduled',
    phone: '98760 34567',
    notes: 'Scheduled campus visit for Saturday at 10:30 AM.',
  },
  {
    id: 'enq-4',
    name: 'Harpreet Singh',
    program: 'UKG (5 – 6 years)',
    shortProgram: 'UKG',
    message: 'Please share the documents needed for admission.',
    time: '5 hours ago',
    date: '07 Dec 2026',
    status: 'Contacted',
    phone: '98760 45678',
    notes: 'Shared document checklist on WhatsApp.',
  },
  {
    id: 'enq-5',
    name: 'Pooja Gupta',
    program: 'Playgroup (2 – 3 years)',
    shortProgram: 'Playgroup',
    message: 'Is there a daycare option after school hours?',
    time: 'Yesterday',
    date: '06 Dec 2026',
    status: 'Contacted',
    phone: '98760 56789',
    notes: 'Explained morning & afternoon batch timings.',
  },
  {
    id: 'enq-6',
    name: 'Manpreet Kaur',
    program: 'Nursery (3 – 4 years)',
    shortProgram: 'Nursery',
    message: 'Thank you for the visit. We would like to confirm the seat.',
    time: 'Yesterday',
    date: '06 Dec 2026',
    status: 'Admitted',
    phone: '98760 67890',
    notes: 'Admission form completed.',
  },
]

export const STATUS_STYLES = {
  New: {
    bg: 'bg-[#FEF9C3]',
    text: 'text-[#854D0E]',
    dot: 'bg-[#FACC15]',
  },
  Contacted: {
    bg: 'bg-[#DBEAFE]',
    text: 'text-[#1E40AF]',
    dot: 'bg-[#3B82F6]',
  },
  'Visit Scheduled': {
    bg: 'bg-[#EDE9FE]',
    text: 'text-[#5B21B6]',
    dot: 'bg-[#8B5CF6]',
  },
  Admitted: {
    bg: 'bg-[#ECFCCB]',
    text: 'text-[#3F6212]',
    dot: 'bg-[#6FBD30]',
  },
  Closed: {
    bg: 'bg-[#E2E8F0]',
    text: 'text-[#334155]',
    dot: 'bg-[#64748B]',
  },
}

export const AVATAR_COLORS = [
  'bg-[#DBEAFE] text-[#1E40AF]',
  'bg-[#FEF9C3] text-[#854D0E]',
  'bg-[#EDE9FE] text-[#5B21B6]',
  'bg-[#ECFCCB] text-[#3F6212]',
  'bg-[#FFE4E6] text-[#9F1239]',
  'bg-[#E0F2FE] text-[#075985]',
]

export const UPCOMING_EVENTS = [
  {
    day: '19',
    month: 'Dec',
    title: 'Christmas Celebration',
    subtitle: 'Shown on website',
    status: 'Published',
  },
  {
    day: '13',
    month: 'Jan',
    title: 'Lohri Celebration',
    subtitle: 'Drafted by Ritu (teacher)',
    status: 'Draft',
  },
  {
    day: '26',
    month: 'Jan',
    title: 'Republic Day Programme',
    subtitle: 'Needs photos',
    status: 'Draft',
  },
]

export const TEAM_ACTIVITY = [
  {
    dot: 'bg-[#2563EB]',
    text: 'Neha marked Rohan Sharma as Visit Scheduled',
    time: '10 mins ago',
  },
  {
    dot: 'bg-[#6FBD30]',
    text: 'Sonia published Christmas Celebration',
    time: '1 hour ago',
  },
  {
    dot: 'bg-[#FACC15]',
    text: 'Neha uploaded 12 photos to Campus Gallery',
    time: '3 hours ago',
  },
  {
    dot: 'bg-[#94A3B8]',
    text: 'Ritu saved Lohri Celebration as draft',
    time: 'Yesterday',
  },
]
