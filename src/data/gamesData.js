export const GAMES_DATA = [
  {
    id: 'retro-vice',
    image: '/027d12d9d5aef61ac2ac42e9b118d4fc.jpg',
    fit: 'portrait',
    title: 'Retro Vice / Open-World Action (GTA Style)',
    character: 'Vice Enforcer',
    categoryLabel: 'Solo & Action',
    filters: ['All', 'Solo & Action'],
    isSoloFriendly: true,
    isSquadFriendly: true,
    hours: [
      { label: '1 Hr', price: 150, rateText: '₹150 / 1 Hr', isSquadPass: false },
      { label: '2 Hrs', price: 280, rateText: '₹280 / 2 Hrs', isSquadPass: false },
      { label: '3 Hrs', price: 400, rateText: '₹400 / 3 Hrs', isSquadPass: false },
      { label: 'Squad Night Pass', price: 750, rateText: '₹750 / Squad Night Pass', isSquadPass: true },
    ],
  },
  {
    id: 'pro-sim-racing',
    image: '/30b68a258106485.Y3JvcCwxOTk5LDE1NjQsMCw0OQ.jpg',
    fit: 'lounge',
    title: 'Pro Sim Racing & Billiards Lounge',
    character: 'Racing Cockpit & Billiards Arena',
    categoryLabel: 'Racing & Squad',
    filters: ['All', 'Racing & Squad', 'Squad & Multiplayer'],
    isSoloFriendly: true,
    isSquadFriendly: true,
    hours: [
      { label: '30 Mins', price: 120, rateText: '₹120 / 30 Mins', isSquadPass: false },
      { label: '1 Hr', price: 220, rateText: '₹220 / 1 Hr', isSquadPass: false },
      { label: '2 Hrs', price: 400, rateText: '₹400 / 2 Hrs', isSquadPass: false },
    ],
  },
  {
    id: 'god-of-war',
    image: '/6267e906163112870821d978e30a8437.jpg',
    fit: 'portrait',
    title: 'God of War / Mythic Action Arena',
    character: 'Kratos',
    categoryLabel: 'Solo & Action',
    filters: ['All', 'Solo & Action'],
    isSoloFriendly: true,
    isSquadFriendly: false,
    hours: [
      { label: '1 Hr', price: 160, rateText: '₹160 / 1 Hr', isSquadPass: false },
      { label: '2 Hrs', price: 300, rateText: '₹300 / 2 Hrs', isSquadPass: false },
      { label: '4 Hrs', price: 550, rateText: '₹550 / 4 Hrs', isSquadPass: false },
    ],
  },
  {
    id: 'spider-man',
    image: '/12961dfd892501e4aa5096ace3ce8ada.jpg',
    fit: 'portrait',
    title: 'Spider-Man / High-Speed Action Console',
    character: 'Spider-Man',
    categoryLabel: 'Solo & Action',
    filters: ['All', 'Solo & Action'],
    isSoloFriendly: true,
    isSquadFriendly: false,
    hours: [
      { label: '1 Hr', price: 150, rateText: '₹150 / 1 Hr', isSquadPass: false },
      { label: '2 Hrs', price: 280, rateText: '₹280 / 2 Hrs', isSquadPass: false },
      { label: '3 Hrs', price: 400, rateText: '₹400 / 3 Hrs', isSquadPass: false },
    ],
  },
  {
    id: 'wwe-bloodline',
    image: '/233056d5fa232b8afb43aae585607164.jpg',
    fit: 'wwe',
    title: 'WWE Championship / Squad Couch Arena',
    character: 'Roman Reigns & The Bloodline',
    categoryLabel: 'Squad & Multiplayer',
    filters: ['All', 'Squad & Multiplayer'],
    isSoloFriendly: false,
    isSquadFriendly: true,
    hours: [
      { label: '1 Hr', price: 200, rateText: '₹200 / 1 Hr Squad', isSquadPass: true },
      { label: '2 Hrs', price: 360, rateText: '₹360 / 2 Hrs Squad', isSquadPass: true },
      { label: '3 Hrs', price: 500, rateText: '₹500 / 3 Hrs Squad', isSquadPass: true },
    ],
  },
  {
    id: 'pro-pc-esports',
    image: '/correct-size-wallpaper-px-px-px-px-458223335.webp',
    fit: 'portrait',
    title: 'Pro PC Esports & FPS / Battle Royale Rig',
    character: 'Cyber Vanguard',
    categoryLabel: 'Solo & PC Esports',
    filters: ['All', 'Solo & Action', 'Solo & PC Esports'],
    isSoloFriendly: true,
    isSquadFriendly: true,
    hours: [
      { label: '1 Hr', price: 140, rateText: '₹140 / 1 Hr', isSquadPass: false },
      { label: '2 Hrs', price: 260, rateText: '₹260 / 2 Hrs', isSquadPass: false },
      { label: '3 Hrs', price: 370, rateText: '₹370 / 3 Hrs', isSquadPass: false },
      { label: '5 Hrs', price: 580, rateText: '₹580 / 5 Hrs', isSquadPass: false },
    ],
  },
  {
    id: 'vice-story-coop',
    image: '/images (1).jpeg',
    fit: 'duo',
    title: 'Vice Story Co-Op / Open-World Duo & Squad Mode',
    character: 'Lucia & Jason',
    categoryLabel: 'Squad & Multiplayer',
    filters: ['All', 'Squad & Multiplayer'],
    isSoloFriendly: false,
    isSquadFriendly: true,
    hours: [
      { label: '1 Hr', price: 180, rateText: '₹180 / 1 Hr Duo/Squad', isSquadPass: true },
      { label: '2 Hrs', price: 330, rateText: '₹330 / 2 Hrs', isSquadPass: true },
      { label: '3 Hrs', price: 460, rateText: '₹460 / 3 Hrs', isSquadPass: true },
    ],
  },
];

export const COMPANION_AVATARS = {
  vice: {
    id: 'vice',
    name: 'Vice Enforcer',
    role: 'Chennai Arena Host',
    image: '/027d12d9d5aef61ac2ac42e9b118d4fc.jpg',
  },
  spider: {
    id: 'spider',
    name: 'Spider-Man',
    role: 'High-Speed Action Host',
    image: '/12961dfd892501e4aa5096ace3ce8ada.jpg',
  },
};

export const PROMPT_RESPONSES = {
  solo: {
    tone: 'solo',
    tag: 'SOLO & ACTION LOBBY • CHENNAI',
    tamil:
      'ஆமா பாஸ்! Retro Vice, Kratos (God of War), Spider-Man மற்றும் Pro PC Esports Rig எல்லாம் Solo ஆட சூப்பரா ரெடியா இருக்கு!',
    helper:
      'Solo & Action filter activated below at Gaming Hub, Chennai — jump into 4K console battles or 240Hz PC rigs starting from ₹140/Hr.',
    status: 'Roster Filtered: Solo & Action (4 Zones)',
  },
  squad: {
    tone: 'squad',
    tag: 'SQUAD & MULTIPLAYER • CHENNAI',
    tamil:
      'மாஸ் என்ட்ரி! உங்க ஸ்குவாட கூட்டிட்டு வாங்க — WWE Bloodline Couch Arena, Vice Story Co-Op & Sim Racing Billiards Lounge காத்திருக்கு!',
    helper:
      'Squad & Multiplayer filter activated and Booking Terminal preset to Squad Mode at Gaming Hub, Chennai.',
    status: 'Roster Filtered: Squad & Multiplayer • Booking Preset: Squad',
  },
  book: {
    tone: 'book',
    tag: 'INSTANT DEMO SLOT BOOKING',
    tamil:
      'சரி பாஸ், உடனே ஸ்லாட் புக் பண்ணலாம்! கீழே உங்க கேம், மணி நேரம் & டைம் ஸ்லாட் செலக்ட் பண்ணி Digital Arena Pass எடுங்க!',
    helper:
      'Scrolled directly to the Gaming Hub, Chennai Slot Booking Terminal — confirm any slot to preview the instant Digital Arena Pass.',
    status: 'Booking Terminal Highlighted • Ready for Check-In',
  },
};

export const MILESTONE_SPEECH = {
  hero: {
    tone: 'solo',
    tag: 'CHENNAI GAME LOBBY HOST',
    tamil:
      'வணக்கம் சென்னை! Gaming Hub-க்கு ரெடியா? தனியா ஆடணுமா இல்ல உங்க ஸ்குவாடோட வரீங்களா?',
    helper:
      'Welcome to Gaming Hub, Chennai! Tap a Tamil quick prompt below to filter Solo games, summon Squad arenas, or jump straight to slot booking.',
    status: 'Lobby Live • Tap a Quick Prompt Below',
  },
  roster: {
    tone: 'squad',
    tag: '7 SIGNATURE ZONES & RATES',
    tamil:
      'உங்க ஃபேவரிட் கேம் & கேரக்டர் இங்க இருக்கு! 30 Mins முதல் 5 Hrs & Squad Night Pass வரைக்கும் செலக்ட் பண்ணுங்க.',
    helper:
      'Hover any card for deep 3D perspective tilt, click an hour pill, and hit "Select & Book Slot" to sync the booking terminal.',
    status: 'Exploring 7 Zones • 3D Hover Tilt Active',
  },
  booking: {
    tone: 'book',
    tag: 'HUD SLOT BOOKING TERMINAL',
    tamil:
      'இப்ப ஸ்லாட் கன்ஃபார்ம் பண்ணலாமா? உங்க கேம், ஸ்குவாட் கவுண்ட் & டைம் ஸ்லாட் செலக்ட் பண்ணி Digital Pass பாருங்க!',
    helper:
      'Simulated client demo flow for Gaming Hub, Chennai — submit to generate a Digital Arena Pass with zero real payment.',
    status: 'Terminal Ready • Instant Digital Arena Pass',
  },
};
