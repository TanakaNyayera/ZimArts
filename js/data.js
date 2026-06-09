// ZimArts Cultural Hub — Data Layer
// All dynamic content sourced from these arrays

// ─── EVENTS DATA ─────────────────────────────────────────────
// NOTE: This file must remain valid JavaScript (commas, braces).
const eventsData = [
  {
    id: 1,
    title: "Echoes of the Savanna",
    category: "Exhibition",
    date: "2026-05-10",
    time: "10:00",
    venue: "ZimArts Main Gallery, Harare",
    description: "A striking solo exhibition by visual artist Rutendo Chikwanda exploring identity, landscape and memory through mixed-media installations combining photography, textiles and found objects.",
    imageUrl: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=600&q=80"
  },
  {
    id: 2,
    title: "Mbira & Marimba Night",
    category: "Music",
    date: "2026-05-17",
    time: "19:00",
    venue: "ZimArts Courtyard Stage",
    description: "An electrifying evening celebrating Zimbabwe's rich musical heritage. Featuring mbira virtuoso Tafadzwa Mhuriro and marimba ensemble Nhunzi, blending traditional rhythms with contemporary jazz influences.",
    imageUrl: "Pics/mbira.jpg"
  },
  {
    id: 3,
    title: "New Voices Film Showcase",
    category: "Film",
    date: "2026-05-24",
    time: "18:30",
    venue: "ZimArts Screening Room",
    description: "An annual showcase of short films by emerging Zimbabwean filmmakers. This year's theme, 'Urban Currents', features 12 films exploring city life, migration and belonging.",
    imageUrl: "Pics/Film.jpg"
  },

  {
    id: 4,
    title: "Introduction to Printmaking",
    category: "Workshop",
    date: "2026-06-07",
    time: "09:00",
    venue: "ZimArts Studio B",
    description: "A two-day hands-on workshop exploring linocut and screen printing techniques. Suitable for beginners. All materials provided. Participants will leave with a portfolio of original prints.",
    imageUrl: "Pics/Painting.jpg"
  },

  {
    id: 5,
    title: "Harare Walls: Street Art Exhibition",
    category: "Exhibition",
    date: "2026-06-14",
    time: "11:00",
    venue: "ZimArts Outdoor Courtyard",
    description: "A curated outdoor exhibition documenting the evolution of Harare's street art scene. Featuring works by 20 muralists alongside a live painting session on the ZimArts boundary wall.",
    imageUrl: "Pics/Art.jpg"
  },

  {
    id: 6,
    title: "Jazz Under the Stars",
    category: "Music",
    date: "2026-06-21",
    time: "20:00",
    venue: "ZimArts Rooftop Terrace",
    description: "A magical open-air jazz evening featuring the Harare Collective, a six-piece band fusing Afro-jazz, chimurenga and soul. Food and drinks available. Limited capacity — book early.",
    imageUrl: "js/jazz2.jpg"
  },

  {
    id: 7,
    title: "Documentary Film: Soil & Spirit",
    category: "Film",
    date: "2026-07-03",
    time: "17:00",
    venue: "ZimArts Screening Room",
    description: "Premiere screening of a documentary following three generations of Zimbabwean women farmers. Followed by a panel discussion with the director, Dr. Shuvai Mhlanga, and community representatives.",
    imageUrl: "Pics/Soil.jpg"
  },

  {
    id: 8,
    title: "Creative Writing Masterclass",
    category: "Workshop",
    date: "2026-07-12",
    time: "10:00",
    venue: "ZimArts Library Space",
    description: "A full-day masterclass led by award-winning novelist Blessing Mushonga. Topics include developing authentic voice, writing from place and navigating the publishing landscape for African writers.",
    imageUrl: "Pics/Creative.jpg"
  },

  {
    id: 9,
    title: "Colours of Zimbabwe: Group Show",
    category: "Exhibition",
    date: "2026-07-19",
    time: "10:00",
    venue: "ZimArts Main Gallery",
    description: "A vibrant group exhibition bringing together 15 painters from across Zimbabwe. Works range from hyperrealist landscapes to abstract explorations of colour theory and cultural symbolism.",
    imageUrl: "Pics/Gallery.jpg"
  },

  {
    id: 10,
    title: "Sounds of the Diaspora",
    category: "Music",
    date: "2026-08-02",
    time: "19:30",
    venue: "ZimArts Courtyard Stage",
    description: "A live music event celebrating Zimbabwean artists in the diaspora. Three acts performing across genres — Afrobeats, neo-soul and spoken word poetry — will take the stage for one night only.",
    imageUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=80"
  },
  {
    id: 11,
    title: "Digital Arts Residency Showcase",
    category: "Exhibition",
    date: "2026-08-15",
    time: "14:00",
    venue: "ZimArts Digital Lab",
    description: "Closing showcase of the 2026 Digital Arts Residency. Six resident artists present interactive installations, generative art and immersive audiovisual works produced during their three-month residency.",
    imageUrl: "https://images.unsplash.com/photo-1563089145-599997674d42?w=600&q=80"
  },
  {
    id: 12,
    title: "Photography Workshop: Light & Story",
    category: "Workshop",
    date: "2026-08-22",
    time: "08:30",
    venue: "ZimArts Studio A + Harare CBD (outdoor)",
    description: "A weekend photography workshop combining studio technique with street photography. Suitable for intermediate photographers. Participants must bring their own camera or smartphone.",
    imageUrl: "https://images.unsplash.com/photo-1452780212456-786e3e3e6d7f?w=600&q=80"
  }
];

// ─── ARTISTS DATA ─────────────────────────────────────────────
const artistsData = [
  {
    id: 1,
    name: "Rutendo Chikwanda",
    discipline: "Visual Art",
    bio: "Rutendo Chikwanda is a Harare-based mixed-media artist whose work interrogates the intersection of personal memory and collective history. Using photography, found textiles and sculptural installation, she constructs layered narratives about identity, displacement and belonging. Her work has been exhibited across sub-Saharan Africa and in London, Berlin and New York. She is a 2024 recipient of the Prince Claus Fund award.",
    imageUrl: "Artists/Rutendo Chikwanda.webp",
    socialLinks: { instagram: "#", twitter: "#", website: "#" }
  },
  {
    id: 2,
    name: "Tafadzwa Mhuriro",
    discipline: "Music",
    bio: "Tafadzwa Mhuriro is widely regarded as one of Zimbabwe's most gifted mbira players of his generation. His compositions draw on traditional Shona spiritual music while incorporating modal jazz harmonics and electronic textures. He has performed at WOMAD, the Johannesburg International Jazz Festival and collaborated with musicians from Mali, Senegal and Portugal. His debut album, 'Mudzimu', was released in 2023.",
    imageUrl: "Artists/Tafadzwa Muriro.jpg",
    socialLinks: { instagram: "#", twitter: "#", website: "#" }
  },
  {
    id: 3,
    name: "Shuvai Mhlanga",
    discipline: "Film",
    bio: "Dr. Shuvai Mhlanga is a documentary filmmaker and cultural researcher whose films explore the lives of ordinary Zimbabweans navigating extraordinary circumstances. Her documentary 'Soil & Spirit' won Best Documentary at the Zanzibar International Film Festival 2025. She holds a PhD in Visual Anthropology from the University of Cape Town and lectures at the Zimbabwe Institute of Vigital Arts.",
    imageUrl: "Artists/Shuvai Mhlanga.jpg",
    socialLinks: { instagram: "#", twitter: "#", website: "#" }
  },
  {
    id: 4,
    name: "Blessing Mushonga",
    discipline: "Literature",
    bio: "Blessing Mushonga is an award-winning novelist and short story writer. Her debut novel, 'The Weight of Dry Seasons', was shortlisted for the 2024 Sunday Times Fiction Prize and longlisted for the Booker Prize. Born in Bulawayo, she writes in both English and Ndebele, exploring themes of memory, womanhood and the quiet violence of colonial inheritance. She is a founding member of the Harare Literary Collective.",
    imageUrl: "Artists/Blessing Mushonga.webp",
    socialLinks: { instagram: "#", twitter: "#", website: "#" }
  },
  {
    id: 5,
    name: "Munashe Dube",
    discipline: "Digital Arts",
    bio: "Munashe Dube is a digital artist and creative technologist working at the intersection of generative art, interactive installation and Afrofuturist worldbuilding. His work uses code, data visualisation and spatial computing to create immersive environments that reimagine African futures. He is the 2026 ZimArts Digital Residency lead artist and a self-taught programmer who began coding at 14.",
    imageUrl: "Artists/Munashe Dube.jpg",
    socialLinks: { instagram: "#", twitter: "#", website: "#" }
  },
  {
    id: 6,
    name: "Chido Nyoni",
    discipline: "Visual Art",
    bio: "Chido Nyoni is a painter and muralist from Gweru whose large-scale public works have transformed the walls of Harare, Bulawayo and Mutare. Her palette is bold and saturated, influenced equally by traditional Ndebele geometric patterns and Mexican muralism. In 2025 she was commissioned to create a 40-metre mural for the Harare Civic Centre. She teaches mural technique at ZimArts annually.",
    imageUrl: "Artists/Chido Nyoni.jpg",
    socialLinks: { instagram: "#", twitter: "#", website: "#" }
  },
  {
    id: 7,
    name: "Farai Banda",
    discipline: "Music",
    bio: "Farai Banda is a jazz guitarist, composer and bandleader. His group, the Harare Collective, has redefined the Zimbabwean jazz scene by fusing chimurenga rhythms, Afrobeat and contemporary jazz harmony. Farai studied at Berklee College of Music and returned to Harare in 2021 with a mission to build a sustainable jazz ecosystem. He runs a weekly jazz jam session at ZimArts every Thursday.",
    imageUrl: "Artists/Farai Banda.png",
    socialLinks: { instagram: "#", twitter: "#", website: "#" }
  },
  {
    id: 8,
    name: "Tsitsi Moyo",
    discipline: "Literature",
    bio: "Tsitsi Moyo is a poet, essayist and spoken word performer. Her collections 'Copper Tongue' and 'After the Rain Season' have been celebrated for their lyrical precision and political urgency. She has performed at the Cape Town International Jazz Festival, TEDx Harare and the British Council Zimbabwe annual lecture series. She facilitates ZimArts' youth creative writing programme for ages 14–25.",
    imageUrl: "Artists/Tsitsi Moyo.jpg",
    socialLinks: { instagram: "#", twitter: "#", website: "#" }
  },
  {
    id: 9,
    name: "Kudzai Phiri",
    discipline: "Film",
    bio: "Kudzai Phiri is a cinematographer and short film director based in Harare. His visual style, characterised by long takes and natural light, has drawn comparisons to the work of Terrence Malick and Ousmane Sembène. His short film 'Dust Season' screened at Tribeca 2025. He mentors young filmmakers through ZimArts' New Voices programme and is currently in pre-production on his first feature.",
    imageUrl: "Artists/Kudzai Phiri.jpg",
    socialLinks: { instagram: "#", twitter: "#", website: "#" }
  }
];

// ─── WORKSHOPS DATA ─────────────────────────────────────────────
const workshopsData = [
  {
    id: 1,
    title: "Introduction to Printmaking",
    facilitator: "Chido Nyoni",
    date: "2026-06-07",
    duration: "2 days (09:00–17:00)",
    cost: "Free",
    spaces: 12,
    description: "Explore linocut and screen printing in this hands-on two-day workshop. No prior experience required. All materials provided. You'll leave with a portfolio of original prints and foundational printmaking skills."
  },
  {
    id: 2,
    title: "Creative Writing Masterclass",
    facilitator: "Blessing Mushonga",
    date: "2026-07-12",
    duration: "1 day (10:00–17:00)",
    cost: "USD 15",
    spaces: 20,
    description: "A full-day immersive masterclass for intermediate writers. Topics include developing authentic voice, writing from place and navigating African publishing. Suitable for fiction, non-fiction and poetry writers."
  },
  {
    id: 3,
    title: "Photography Workshop: Light & Story",
    facilitator: "Kudzai Phiri",
    date: "2026-08-22",
    duration: "2 days (08:30–16:30)",
    cost: "USD 20",
    spaces: 15,
    description: "Combining studio technique with street photography, this weekend workshop develops your eye for light, composition and narrative. Suitable for intermediate level. Bring your own camera or smartphone."
  },
  {
    id: 4,
    title: "Digital Art Fundamentals",
    facilitator: "Munashe Dube",
    date: "2026-09-05",
    duration: "3 days (10:00–16:00)",
    cost: "Free",
    spaces: 10,
    description: "An introduction to digital art tools — Procreate, Adobe Fresco and generative code sketching with p5.js. No prior digital art experience required. Devices provided. Open to ages 16 and above."
  },
  {
    id: 5,
    title: "Mbira for Beginners",
    facilitator: "Tafadzwa Mhuriro",
    date: "2026-09-19",
    duration: "4 sessions (Saturdays, 10:00–13:00)",
    cost: "USD 10",
    spaces: 8,
    description: "Learn the foundational tunings, rhythms and songs of the mbira dzavadzimu. This four-session course takes absolute beginners through the basics of holding, tuning and playing Zimbabwe's most sacred instrument."
  }
];

// ─── GALLERY DATA ─────────────────────────────────────────────
const galleryData = [
  { id: 1, category: "Exhibitions", caption: "Echoes of the Savanna — Rutendo Chikwanda", imageUrl: "Pics/Victoria-Falls-Places-To-See-Attractions-In-Zimbabwe-6.jpg" },
  { id: 2, category: "Exhibitions", caption: "Harare Walls — group mural exhibition", imageUrl: "Pics/Art.jpg" },
  { id: 3, category: "Exhibitions", caption: "Colours of Zimbabwe — group show opening night", imageUrl: "Pics/Gallery.jpg" },
  { id: 4, category: "Exhibitions", caption: "Digital Residency 2025 — Munashe Dube installation", imageUrl: "js/Jazz1.webp" },

  { id: 5, category: "Events", caption: "Mbira & Marimba Night — live performance", imageUrl: "Pics/mbira.jpg" },
  { id: 6, category: "Events", caption: "Jazz Under the Stars — Farai Banda performing", imageUrl: "js/jazz2.jpg" },
  { id: 7, category: "Events", caption: "New Voices Film Showcase 2025", imageUrl: "Pics/Film.jpg" },
  { id: 8, category: "Events", caption: "Sounds of the Diaspora — sold-out crowd", imageUrl: "Pics/Creative.jpg" },


  { id: 9, category: "Studio", caption: "Printmaking workshop in Studio B", imageUrl: "Pics/Painting.jpg" },
  { id: 10, category: "Studio", caption: "Creative Writing Masterclass — Blessing Mushonga", imageUrl: "Pics/Creative.jpg" },
  { id: 11, category: "Studio", caption: "Photography workshop — outdoor session", imageUrl: "Pics/Soil.jpg" },
  { id: 12, category: "Studio", caption: "ZimArts Digital Lab — residency workspace", imageUrl: "Pics/Soil.jpg" },

  { id: 13, category: "Exhibitions", caption: "Curator talk — Colours of Zimbabwe", imageUrl: "Pics/Art.jpg" },
  { id: 14, category: "Events", caption: "Community open day at ZimArts courtyard", imageUrl: "Pics/Victoria-Falls-Places-To-See-Attractions-In-Zimbabwe-6.jpg" }
];

// ─── TEAM DATA ─────────────────────────────────────────────────
const teamData = [
  {
    name: "Brendon Nyayera",
    role: "Executive Director",
    imageUrl: "Team/Brendon Nyayera- Executive Director.jpeg",
    bio: "Brendon Nyayera is the Executive Director overseeing ZimArts' strategic direction and day-to-day leadership."
  },

  {
    name: "Ignatious Maunga",
    role: "Programme Director",
    imageUrl: "Team/Ignatious Maunga- Programme director.jpeg",
    bio: "Ignatious Maunga is the Programme Director coordinating ZimArts' annual programming and partnerships."
  },

  {
    name: "Mutsa Kapoya",
    role: "Community Engagement Lead",
    imageUrl: "Team/Mutsa Shungu-Community Engagement Lead.jpeg",
    bio: "Mutsa Kapoya is the Community Engagement Lead building bridges between ZimArts and local communities."
  },

  {
    name: "Wesle Mjuma",
    role: "Digital & Communications",
    imageUrl: "Team/Wesle Mjuma- Digital and communications.jpeg",
    bio: "Wesle Mjuma is responsible for Digital & Communications, supporting ZimArts' online presence and multimedia documentation." 

  }
];

