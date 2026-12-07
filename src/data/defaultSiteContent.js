import { CONTACT, GALLERY_IMAGES, PROGRAMS } from './index.js'

function buildGallery(folder, featured, extraFiles, baseTitle, baseCaption) {
  const isVideo = (file) => /\.(mp4|webm|mov)$/i.test(file)
  const featuredSet = new Set(featured.map((p) => p.file))
  const featuredItems = featured.map((p, idx) => ({
    id: `${folder}-feat-${idx + 1}`,
    src: `/assets/event/${folder}/${p.file}`,
    type: isVideo(p.file) ? 'video' : 'image',
    title: p.title,
    caption: p.caption,
  }))
  const extraItems = extraFiles
    .filter((file) => !featuredSet.has(file))
    .map((file, idx) => ({
      id: `${folder}-extra-${idx + 1}`,
      src: `/assets/event/${folder}/${file}`,
      type: isVideo(file) ? 'video' : 'image',
      title: isVideo(file)
        ? `${baseTitle} Reel`
        : `${baseTitle} #${featuredItems.length + idx + 1}`,
      caption: baseCaption,
    }))
  return [...featuredItems, ...extraItems]
}

const HALLOWEEN_FILES = [
  'reel.mp4',
  'halloween-02.jpg', 'halloween-03.jpg', 'halloween-04.jpg', 'halloween-05.jpg',
  'halloween-06.jpg', 'halloween-07.jpg', 'halloween-08.jpg', 'halloween-09.jpg',
  'halloween-10.jpg', 'halloween-11.jpg', 'halloween-12.jpg', 'halloween-13.jpg',
  'halloween-14.jpg', 'halloween-15.jpg', 'halloween-16.jpg', 'halloween-17.jpg',
  'halloween-18.jpg', 'halloween-19.jpg', 'halloween-21.jpg',
]

const DIWALI_FILES = [
  'diwali-01.jpg', 'diwali-02.jpg', 'diwali-03.jpg', 'diwali-04.jpg',
  'diwali-05.jpg', 'diwali-06.jpg', 'diwali-07.jpg', 'diwali-08.jpg',
  'diwali-09.jpg', 'diwali-10.jpg', 'diwali-11.jpg', 'diwali-12.jpg',
  'diwali-13.jpg', 'diwali-14.jpg', 'diwali-15.jpg', 'diwali-video-01.mp4',
]

const DUSHHERA_FILES = [
  'dushhera-01.jpg', 'dushhera-02.jpg', 'dushhera-video-01.mp4', 'dushhera-video-02.mp4',
]

const CAMPUS_ACTIVITY_FILES = [
  'insta-reel-01.mp4', 'insta-reel-02.mp4', 'insta-reel-03.mp4',
  'collecting-balls-activity.mp4', 'mud-magic-sand-activity.mp4', 'navratri-activity.mp4',
  'campus-video-01.mp4', 'event-video-02.mp4', 'event-video-03.mp4', 'event-video-04.mp4', 'event-video-05.mp4',
  'campus-activity-16.jpg', 'campus-activity-17.jpg', 'campus-activity-19.jpg',
  'campus-activity-20.jpg', 'campus-activity-21.jpg', 'campus-activity-22.jpg', 'campus-activity-23.jpg',
  'campus-01.jpg', 'campus-02.jpg', 'campus-03.jpg', 'campus-04.jpg', 'campus-05.jpg',
  'campus-07.jpg', 'campus-08.jpg', 'campus-09.jpg', 'campus-10.jpg', 'campus-11.jpg',
  'campus-12.jpg', 'campus-13.jpg', 'campus-14.jpg', 'campus-15.jpg',
]

const BIRTHDAY_FILES = [
  'celebration-15.jpg', 'celebration-17.jpg',
  'celebration-20.jpg', 'celebration-21.jpg', 'celebration-22.jpg', 'celebration-29.jpg',
  'celebration-30.jpg', 'celebration-31.jpg', 'celebration-33.jpg', 'celebration-34.jpg',
  'celebration-36.jpg', 'celebration-37.jpg',
  'birthday-video-01.mp4', 'event-video-01.mp4',
]

export const DEFAULT_SITE_CONTENT = {
  hero: {
    eyebrow: 'Admissions Open 2026–27',
    subtitle:
      'A joyful beginning with caring teachers, creative activities and play-based learning in Mandi Gobindgarh.',
    heroImage: '/assets/hero-toddler-photo.png',
    heroImageAlt: 'Happy child playing with teddy bear and colourful rings at NexGen Playway',
    primaryCtaLabel: 'Book a School Visit',
    secondaryCtaLabel: 'Watch Our Campus',
    highlights: [
      { id: 'hl-1', label: 'Early Brain Growth', icon: 'Brain' },
      { id: 'hl-2', label: 'Play-Based Learning', icon: 'Smile' },
      { id: 'hl-3', label: 'Social Confidence', icon: 'Heart' },
      { id: 'hl-4', label: 'Art & Creativity', icon: 'Palette' },
      { id: 'hl-5', label: 'Safe Play Zone', icon: 'ShieldCheck' },
    ],
  },

  programs: PROGRAMS.map((p) => ({ ...p })),

  galleryCategories: ['Campus', 'Classroom', 'Activity', 'Celebration'],

  gallery: GALLERY_IMAGES.map((g, idx) => ({
    id: `gal-${idx + 1}`,
    type: 'image',
    ...g,
  })),

  videoBubbles: [
    {
      id: 'bub-1',
      title: 'Playgroup Fun Circle',
      src: '/assets/video/Video-19234.mp4',
      color: '#4361EE',
      size: 'large',
      layout: 'lg:absolute lg:left-[1%] lg:top-[10px]',
    },
    {
      id: 'bub-2',
      title: 'Creative Play & Toys',
      src: '/assets/video/Video-55369.mp4',
      color: '#FBB740',
      size: 'medium',
      layout: 'mt-8 lg:mt-0 lg:absolute lg:left-[37%] lg:top-[80px]',
    },
    {
      id: 'bub-3',
      title: 'Outdoor Activity Moments',
      src: '/assets/video/Video-70873.mp4',
      color: '#6FBD30',
      size: 'large',
      layout: 'lg:absolute lg:left-[67%] lg:top-0',
    },
    {
      id: 'bub-4',
      title: 'Classroom Smiles',
      src: '/assets/video/Video-74576.mp4',
      color: '#FF5733',
      size: 'small',
      layout: 'mt-8 lg:mt-0 lg:absolute lg:left-[9%] lg:top-[430px]',
    },
    {
      id: 'bub-5',
      title: 'Music & Rhythm',
      src: '/assets/video/Video-92783.mp4',
      color: '#8FB0FF',
      size: 'medium',
      layout: 'lg:absolute lg:left-[38%] lg:top-[390px]',
    },
    {
      id: 'bub-6',
      title: 'Celebration Time',
      src: '/assets/video/Video-96393.mp4',
      color: '#1E2A5E',
      size: 'small',
      layout: 'mt-8 lg:mt-0 lg:absolute lg:left-[71%] lg:top-[365px]',
    },
  ],

  events: [
    {
      id: 'halloween',
      title: 'Halloween Costume Fiesta',
      subtitle: 'Spooky fun and creative costumes!',
      themeColor: '#E53E3E',
      bgColor: 'bg-[#FFF5F5]',
      borderColor: 'border-[#FED7D7]',
      iconBg: 'bg-[#FED7D7]/70 text-[#E53E3E]',
      rayColor: '#FF8787',
      iconType: 'diya',
      photos: buildGallery(
        'halloween',
        [
          {
            file: 'halloween-02.jpg',
            title: 'Halloween Costume Assembly',
            caption: 'Children showcasing their creative and colourful costumes during the morning circle.',
          },
          {
            file: 'halloween-13.jpg',
            title: 'Classroom Costume Parade',
            caption: 'Joyful smiles as little ones share their character stories with friends.',
          },
        ],
        HALLOWEEN_FILES,
        'Halloween Fiesta Moment',
        'Playful costume dress-up, creative expression and Halloween fun at NexGen.'
      ),
    },
    {
      id: 'gurudwara',
      title: 'Gurudwara Visit & Blessings',
      subtitle: 'Peaceful darshan, gratitude and prayers.',
      themeColor: '#D97706',
      bgColor: 'bg-[#FFFBEB]',
      borderColor: 'border-[#FDE68A]',
      iconBg: 'bg-[#FDE68A]/70 text-[#D97706]',
      rayColor: '#FBB740',
      iconType: 'people',
      photos: buildGallery(
        'gurudwara-visit',
        [
          {
            file: 'gurudwara-01.jpg',
            title: 'Gurudwara Sahib Darshan',
            caption: 'Children learning values of gratitude, sharing and seeking elders blessings.',
          },
          {
            file: 'gurudwara-02.jpg',
            title: 'Community Warmth & Prayers',
            caption: 'Quiet moments of reflection and moral education in early childhood.',
          },
        ],
        ['gurudwara-01.jpg', 'gurudwara-02.jpg'],
        'Blessings & Visit',
        'Cherished moments of warmth, respect and community bonding.'
      ),
    },
    {
      id: 'playway-activities',
      title: 'Playway Fun & Activities',
      subtitle: 'Playful learning, art and everyday joy!',
      themeColor: '#16A34A',
      bgColor: 'bg-[#F0FDF4]',
      borderColor: 'border-[#BBF7D0]',
      iconBg: 'bg-[#BBF7D0]/70 text-[#16A34A]',
      rayColor: '#34D399',
      iconType: 'palette',
      photos: buildGallery(
        'playway-activities',
        [
          {
            file: 'campus-activity-16.jpg',
            title: 'Active Classroom Engagement',
            caption: 'Hands-on play, motor skill games and joyful learning moments at NexGen.',
          },
          {
            file: 'campus-activity-17.jpg',
            title: 'Safe Soft Play & Discovery',
            caption: 'Children exploring creativity, blocks and group activities with caring mentors.',
          },
        ],
        CAMPUS_ACTIVITY_FILES,
        'Campus Activity',
        'Joyful everyday classroom activities and play-based learning at NexGen.'
      ),
    },
    {
      id: 'mindfulness',
      title: 'Yoga',
      subtitle: 'A calm mind, a happy heart.',
      themeColor: '#7C3AED',
      bgColor: 'bg-[#FAF5FF]',
      borderColor: 'border-[#E9D5FF]',
      iconBg: 'bg-[#E9D5FF]/70 text-[#7C3AED]',
      rayColor: '#A78BFA',
      iconType: 'mindful',
      photos: buildGallery(
        'yoga',
        [
          {
            file: 'yoga-01.jpg',
            title: 'Morning Yoga Stretch Circle',
            caption: 'Gentle stretching and breathing exercises on child-safe soft mats.',
          },
          {
            file: 'yoga-03.jpg',
            title: 'Calm Postures & Animal Poses',
            caption: 'Building agility, bodily balance and calm concentration every morning.',
          },
        ],
        ['yoga-01.jpg', 'yoga-02.jpg', 'yoga-03.jpg', 'yoga-04.jpg'],
        'Morning Yoga Session',
        'Building balance, mindfulness and cheerful energy on soft mats.'
      ),
    },
    {
      id: 'diwali',
      title: 'Diwali Celebrations & Crafts',
      subtitle: 'Crafting happiness for the festival of lights.',
      themeColor: '#65A30D',
      bgColor: 'bg-[#F7FEE7]',
      borderColor: 'border-[#D9F99D]',
      iconBg: 'bg-[#D9F99D]/70 text-[#65A30D]',
      rayColor: '#A3E635',
      iconType: 'palette',
      photos: buildGallery(
        'diwali',
        [
          {
            file: 'diwali-01.jpg',
            title: 'Diwali Art & Rangoli Prep',
            caption: 'Developing fine hand-eye coordination with tactile festival craft projects.',
          },
          {
            file: 'diwali-08.jpg',
            title: 'Festival of Lights Smiles',
            caption: 'Creating handmade diyas and festive keepsakes to bring warmth home.',
          },
        ],
        DIWALI_FILES,
        'Diwali Celebration',
        'Tactile art, festive crafts and joyful Diwali classroom celebrations.'
      ),
    },
    {
      id: 'dushhera',
      title: 'Dushhera Celebrations',
      subtitle: 'Storytelling, culture and joyful traditions.',
      themeColor: '#EA580C',
      bgColor: 'bg-[#FFF7ED]',
      borderColor: 'border-[#FED7AA]',
      iconBg: 'bg-[#FED7AA]/70 text-[#EA580C]',
      rayColor: '#FB923C',
      iconType: 'diya',
      photos: buildGallery(
        'dushhera',
        [
          {
            file: 'dushhera-01.jpg',
            title: 'Dushhera Cultural Assembly',
            caption: 'Children learning timeless values of good triumphing over evil.',
          },
          {
            file: 'dushhera-02.jpg',
            title: 'Festive Dress-Up & Joy',
            caption: 'Celebrating Indian heritage with music, props and cheerful smiles.',
          },
        ],
        DUSHHERA_FILES,
        'Dushhera Celebration',
        'Joyful cultural storytelling and Dushhera festivities at NexGen.'
      ),
    },
    {
      id: 'color-days',
      title: 'Birthday Celebrations',
      subtitle: 'A splash of colors and endless joy.',
      themeColor: '#2563EB',
      bgColor: 'bg-[#EFF6FF]',
      borderColor: 'border-[#BFDBFE]',
      iconBg: 'bg-[#BFDBFE]/70 text-[#2563EB]',
      rayColor: '#60A5FA',
      iconType: 'masks',
      photos: buildGallery(
        'birthday-celebrations',
        [
          {
            file: 'celebration-20.jpg',
            title: 'Themed Costume Assembly',
            caption: 'Sensory discovery through color identification, group rhymes and theme dressing.',
          },
          {
            file: 'celebration-30.jpg',
            title: 'Vibrant Theme Day Smiles',
            caption: 'Immersive themed activities bringing preschool storytelling alive.',
          },
        ],
        BIRTHDAY_FILES,
        'Birthday & Theme Celebration',
        'Smiling faces, colourful themes and joyful classroom celebrations.'
      ),
    },
    {
      id: 'dance-rhythm',
      title: 'Dance, Rhythm & Duppia',
      subtitle: 'Groove, move and celebrate!',
      themeColor: '#C026D3',
      bgColor: 'bg-[#FDF4FF]',
      borderColor: 'border-[#F5D0FE]',
      iconBg: 'bg-[#F5D0FE]/70 text-[#C026D3]',
      rayColor: '#F472B6',
      iconType: 'dance',
      photos: buildGallery(
        'dance-rhythm',
        [
          {
            file: 'dance-01.jpg',
            title: 'Happy Feet Dance Steps',
            caption: 'Rhythmic coordination, stage presence and uninhibited musical joy.',
          },
          {
            file: 'dance-02.jpg',
            title: 'Musical Expression',
            caption: 'Encouraging every child to step up, clap and shine with friends.',
          },
        ],
        ['dance-01.jpg', 'dance-02.jpg', 'dance-03.jpg'],
        'Dance & Rhythm',
        'Music, movement and cheerful stage confidence.'
      ),
    },
  ],

  parentSpeak: {
    testimonials: [
      {
        id: 'test-1',
        quote:
          "I really enjoyed being part of today's event. The atmosphere was so engaging and fun that I feel like coming back again and again. Thank you so much for such a memorable experience.",
        author: 'Happy Parent',
        role: 'Parent · Mandi Gobindgarh',
      },
      {
        id: 'test-2',
        quote:
          "I had such a great time at today's event—it was so enjoyable that I'd love to join events like this every day. Huge congratulations on placing first in both diya making and rangoli making, and thank you for hosting such a wonderful celebration.",
        author: 'Happy Parent',
        role: 'Parent · Mandi Gobindgarh',
      },
      {
        id: 'test-3',
        quote:
          "It felt wonderful to attend today's event. My child studies here and is always coming home having learned something new, and joining today gave me a great experience as well—something I'm excited about for my child's journey ahead.",
        author: 'Happy Parent',
        role: 'NexGen Playway · Mandi Gobindgarh',
      },
      {
        id: 'test-4',
        quote:
          'The event was truly wonderful, and everyone thoroughly enjoyed themselves. Thank you so much for bringing everyone together, and all the best for next year.',
        author: 'Happy Parent',
        role: 'Parent · Mandi Gobindgarh',
      },
    ],
    videoStories: [
      {
        id: 'vid-1',
        src: '/assets/event/parent-videos/parent-video-01.mp4',
        poster: '/assets/event/parent-videos/parent-poster-01.webp',
        roleLabel: 'Happy Parent',
        shortQuote:
          "I had such a wonderful time at the event—I enjoyed it so much that I'd love to experience it again and again. Truly the best!",
        longQuote:
          "I really enjoyed being part of today's event. The atmosphere was so engaging and fun that I feel like coming back again and again. Thank you so much for such a memorable experience.",
        accent: '#FF7043',
      },
      {
        id: 'vid-2',
        src: '/assets/event/parent-videos/parent-video-02.mp4',
        poster: '/assets/event/parent-videos/parent-poster-02.webp',
        roleLabel: 'Happy Parent',
        shortQuote:
          "I enjoyed today's event so much that I feel like attending gatherings like this every single day. Congratulations on coming first in both diya making and rangoli making!",
        longQuote:
          "I had such a great time at today's event—it was so enjoyable that I'd love to join events like this every day. Huge congratulations on placing first in both diya making and rangoli making, and thank you for hosting such a wonderful celebration.",
        accent: '#42A5F5',
      },
      {
        id: 'vid-3',
        src: '/assets/event/parent-videos/parent-video-04.mp4',
        poster: '/assets/event/parent-videos/parent-poster-04.webp',
        roleLabel: 'Parent Attendee',
        shortQuote:
          'Coming here felt so welcoming. My child studies here and loves it, learning new things every time, and attending today was a wonderful first-time experience for me too.',
        longQuote:
          "It felt wonderful to attend today's event. My child studies here and is always coming home having learned something new, and joining today gave me a great experience as well—something I'm excited about for my child's journey ahead.",
        accent: '#66BB6A',
      },
      {
        id: 'vid-4',
        src: '/assets/event/parent-videos/parent-video-03.mp4',
        poster: '/assets/event/parent-videos/parent-poster-03.webp',
        roleLabel: 'Happy Parent',
        shortQuote:
          'It was a wonderful gathering where everyone had a great time. Wishing everyone all the best for the year ahead!',
        longQuote:
          'The event was truly wonderful, and everyone thoroughly enjoyed themselves. Thank you so much for bringing everyone together, and all the best for next year.',
        accent: '#AB47BC',
      },
    ],
  },

  contact: { ...CONTACT },
}
