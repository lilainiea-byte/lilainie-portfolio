export type ProjectType = "lab" | "programs" | "campaigns";

export const TYPE_ORDER: ProjectType[] = ["lab", "programs", "campaigns"];

export const typeLabels: Record<ProjectType, string> = {
  lab: "Lab",
  programs: "Programs",
  campaigns: "Campaigns",
};

export type TypeFilter = "all" | ProjectType;

/** Reads a ?type= value; anything unknown (including the old ?focus= param) falls back to "all". */
export function parseType(value: string | string[] | undefined): TypeFilter {
  const v = Array.isArray(value) ? value[0] : value;
  return TYPE_ORDER.includes(v as ProjectType) ? (v as ProjectType) : "all";
}

export type Photo = {
  src: string;
  alt: string;
  position?: string; // CSS object-position
  fit?: boolean; // object-contain instead of cover
};

export type Project = {
  slug: string;
  title: string;
  context: string; // e.g. "Skills For Change (Non-Profit)" or "Freelance"
  description: string;
  tags: string[];
  type: ProjectType;
  featured?: boolean; // shown as a large case on the Work page and in the home teaser
  display?: { lead: string; accent: string }; // headline split: serif italic accent on `accent`; include a trailing space in `lead` when needed
  blurb?: string; // one-line summary used on case cards
  caseMeta?: string[]; // mono metadata parts shown after "Case NN"
  stats?: { value: string; label: string }[]; // big figures on case cards
  chips?: string[]; // short chips on case cards
  heroPhoto?: Photo; // duotone circle on case cards
  insetPhoto?: Photo; // small duotone circle overlapping the hero photo
  initials?: string; // list row tile when there is no image
  listNote?: string; // mono note on desktop list rows
  status?: string; // Lab items: e.g. "In testing"
  cta?: { label: string; href: string }; // optional call to action in the detail view
  note?: string; // small note next to the call to action
  link?: string; // external URL, if the project lives elsewhere
  fileUrl?: string; // path under /public/files, if you're uploading a PDF/doc
  image?: string; // path under /public/images (list thumbnail and detail view)
  imagePosition?: string; // CSS object-position, e.g. "50% 40%"
  extraFiles?: { label: string; url: string }[]; // supplemental PDFs/docs shown in detail view
  extraImages?: { src: string; label?: string }[]; // supplemental images shown in detail view
  extraLinks?: { label: string; url: string }[]; // supplemental external links shown in detail view
  impact?: string[]; // short outcome chips, shown in the detail view only
};

// Add projects below. Each one needs a `type`. Items with `featured: true`
// render as large case cards on /projects; the rest go in the "More work" list.
export const projects: Project[] = [
  {
    slug: "the-network-women-in-technology",
    title: "The Network: Women in Technology",
    context: "The King's Trust Canada (Non-Profit)",
    description:
      "A networking event only works if people know where to be and when. For the Toronto edition of The Network: Women in Technology, our series with KPMG, I designed and built a microsite for the day, prototyping it with Claude Code. The agenda, the demo stations, and everything in between lived in one place, and young people kept pulling it up from start to finish.\n\nBehind the scenes on all three editions, Calgary, Vancouver and Toronto, I set up registration, built automated emails to keep people in the loop, and turned each event's data into an insight deck for the team. My favourite part comes after the event, when the data tells us what to try next time.",
    type: "programs",
    featured: true,
    display: { lead: "The ", accent: "Network" },
    blurb: "An event about AI in tech careers, with a microsite I built using AI. Young people kept coming back to it all day.",
    caseMeta: ["The Network", "The King's Trust Canada", "With KPMG"],
    chips: ["Calgary, Vancouver, Toronto", "Microsite built with AI prototyping"],
    heroPhoto: {
      src: "/images/projects/network-kpmg-toronto.jpg",
      alt: "Lilainie holding a King's Trust Canada photo frame at The Network in Toronto",
      position: "50% 42%",
    },
    image: "/images/projects/network-kpmg-toronto.jpg",
    imagePosition: "50% 42%",
    tags: ["MEL", "Data", "AI Prototyping", "Automation", "Implementation"],
  },
  {
    slug: "black-youth-in-steam",
    title: "Black Youth In STEAM",
    context: "Skills For Change (Non-Profit)",
    description:
      "I coordinated Black Youth In STEAM, a free 7-week hybrid program giving Black youth ages 14 to 18 hands-on exposure to STEM careers, from flight simulation and suturing to Micro:Bit coding. I ran it end to end across four cohorts of 25: recruitment, onboarding, parent and youth communication, logistics, and on-the-ground support at every virtual session, in-person workshop, and partner field trip. I also built the systems underneath it: intake forms redesigned to be accessible and efficient, onboarding materials for info sessions, attendance tracking forms, and the program data I maintained for reporting throughout.\n\nWhen I took over outreach, applications grew from around 20 to over 60 per cohort, filling every seat with a waitlist behind it, and roughly 85% of accepted youth completed the program. In the 2024-25 program year, 100% of participants reported being on track to graduate, 96% left motivated to pursue STEM, and 89% said they felt a sense of belonging in STEM spaces.\n\nI used participant surveys to keep the program honest, tailoring sessions to what youth said they needed and pitching improvements to my manager. That's how I created \"The Science of Social Media,\" a new workshop on branding and pitching yourself on platforms like LinkedIn that became part of the curriculum. Graduates joined an alumni network with curated resources and mentor connections. Funded by the Ontario Ministry of Citizenship and Multiculturalism and delivered with York University, Centennial College, Tropicana Community Services, Urban Pilots Network, the Toronto Symphony Orchestra, the AGO, and Young People's Theatre, the program's impact was recognized with the Power of Inclusion 5.0 Youth Leadership Award from the Council of Nigerian Professionals, nominated by a participant.",
    type: "programs",
    featured: true,
    display: { lead: "Black Youth ", accent: "In STEAM" },
    blurb: "I helped rebuild a STEM program for Black youth around what participants told us.",
    caseMeta: ["Black Youth In STEAM", "Skills For Change", "4 cohorts"],
    stats: [
      { value: "20 to 60+", label: "applications per cohort" },
      { value: "~85%", label: "of accepted youth completed" },
    ],
    chips: ["Power of Inclusion 5.0 Youth Leadership Award"],
    heroPhoto: { src: "/images/projects/byis-award-ceremony.jpg", alt: "Lilainie with a Black Youth In STEAM award", position: "50% 28%" },
    insetPhoto: { src: "/images/projects/black-youth-in-steam-banner.png", alt: "Black Youth In STEAM banner" },
    tags: ["Program Design", "Data", "Partnerships", "Implementation", "Continuous Improvement"],
    image: "/images/projects/black-youth-in-steam-banner.png",
    imagePosition: "50% 50%",
    impact: [
      "96% motivated to pursue STEM",
      "Applications tripled (20 → 60+)",
      "100% on track to graduate",
      "~85% completion across 4 cohorts",
      "Power of Inclusion 5.0 Award winner",
    ],
    extraImages: [
      { src: "/images/projects/byis-award-ceremony.jpg", label: "Youth Leadership Award Ceremony" },
      { src: "/images/projects/byis-youth-leadership-award.jpg", label: "Youth Leadership Award" },
    ],
  },
  {
    slug: "ubuntu-dementia-care",
    title: "Ubuntu In Dementia Care",
    context: "Skills For Change (Non-Profit)",
    description:
      "I coordinated Ubuntu In Dementia Care, an 8-session wellness and education program for Black family caregivers in the GTA and Scarborough. Named for the African philosophy of shared humanity, \"I am because we are,\" it gave caregivers a culturally affirming space to learn and heal together, with sessions delivered alongside a registered social worker covering dementia education, caregiver burnout, and financial, legal, and after-life planning with professionals in each field. Day to day, I supported recruitment, ran onboarding and info sessions, led participant communication, and tracked the program data behind our impact reporting.\n\nThe part I'm proudest of is what that data changed. Early feedback showed most caregivers were balancing full workdays with caregiving, so I used it to shift the program to a heavily online hybrid while keeping the care home visit in person. Attendance held steady while participation got easier for the people the program was built for.\n\nThat in-person visit was a partnership with Alexis Lodge, a Scarborough dementia care residence known for home-like, culturally attuned memory care, where caregivers could meet staff and see for themselves that culturally aligned support exists. Participants left with a peer network of Black caregivers and culturally relevant resources to lean on. I had studied the social determinants of health in my coursework; here I worked on them directly, helping close gaps in access, trust, and culturally relevant care for real families. Ubuntu In Dementia Care was funded by the Ontario Trillium Foundation and delivered with Tropicana Community Services.",
    type: "programs",
    featured: true,
    display: { lead: "Ubuntu In ", accent: "Dementia Care" },
    blurb: "Feedback showed caregivers were juggling full workdays, so I moved the program mostly online and kept the care home visit in person.",
    caseMeta: ["Ubuntu in dementia care", "Skills For Change", "Attendance held steady"],
    chips: ["Attendance held steady", "Mostly online, one visit in person"],
    heroPhoto: { src: "/images/projects/ubuntu-dementia-care.jpg", alt: "Ubuntu In Dementia Care program artwork", position: "50% 50%" },
    tags: ["Program Design", "Data", "Partnerships", "Implementation", "Continuous Improvement"],
    image: "/images/projects/ubuntu-dementia-care.jpg",
    imagePosition: "50% 50%",
    impact: [
      "Feedback-driven hybrid redesign",
      "8-session caregiver program",
      "Trillium-funded",
    ],
    extraImages: [
      { src: "/images/projects/sfc-citizenship-award.jpg", label: "SFC Citizenship Award" },
    ],
  },
  {
    slug: "pee4pizza-sti-testing-campaign",
    title: "Pee4Pizza: Campus STI Testing Campaign",
    context: "McMaster Student Wellness Centre",
    description:
      "Getting students tested for STIs is not an information problem, it is a design problem. Pee4Pizza was the Student Wellness Centre's answer: a free, confidential STI testing day on campus, run in partnership with Hamilton Public Health, where a quick urine test for chlamydia and gonorrhea, the two most common STIs for this age group in Hamilton, came with free pizza. The design removes every barrier at once. Cost, gone. Distance, gone. Stigma, traded for a campaign name you cannot say with a straight face. What is left is the easiest possible version of a healthy decision.\n\nOf everything I worked on in two years as a Communications Assistant at the Student Wellness Centre, this campaign was a favourite. The role had me translating clinical research into plain language health promotion for a campus of 37,000+ students, working alongside the McMaster health promotion team and partnering with Hamilton Health Sciences on co-branded campaigns. For Pee4Pizza, I was tasked with creating the promotional materials: the social media flyers, stickers, and event creative that carried the campaign across campus channels, all pointing to one drop-in day where no appointment, no student ID, and no OHIP card stood between a student and a test. The campaign was picked up and cross-posted by Hamilton Public Health, and the February 2024 testing day ran out of CIBC Hall in the heart of the student centre. Both posts are linked below.\n\nThis campaign is part of why I talk about health systems the way I do. The clinic was already there. The test was already free. What made students show up was design that met them where they were, and that is the kind of work I want to keep doing.",
    type: "campaigns",
    featured: true,
    display: { lead: "Pee4", accent: "Pizza" },
    blurb: "Getting students tested isn't an information problem, it's a design problem. Free test, free pizza, a name you can't say with a straight face.",
    caseMeta: ["Pee4Pizza", "McMaster Student Wellness Centre", "With Hamilton Public Health"],
    chips: ["With Hamilton Public Health", "Flyers, stickers, event creative"],
    heroPhoto: { src: "/images/projects/pee4pizza-team-photo.jpg", alt: "The Pee4Pizza team with signs", position: "50% 60%" },
    insetPhoto: { src: "/images/projects/pee4pizza-flyer.jpg", alt: "Pee4Pizza flyer" },
    tags: ["Creative Design", "Partnerships", "Implementation"],
    image: "/images/projects/pee4pizza-flyer.jpg",
    imagePosition: "50% 50%",
    impact: [
      "Partnership with Hamilton Public Health",
      "Promo materials: flyers, stickers + event creative",
      "93% first review approval across the role",
    ],
    extraImages: [
      { src: "/images/projects/pee4pizza-team-photo.jpg", label: "Team Photo" },
      { src: "/images/projects/pee4pizza-health-promotion-assistant.jpg", label: "Lilainie and a Health Promotion Assistant" },
    ],
    extraLinks: [
      { label: "Campaign Post: @mcmasterswc on Instagram", url: "https://www.instagram.com/p/C2uiDMuLcV3/" },
      { label: "Cross-Post: Hamilton Public Health on Facebook", url: "https://www.facebook.com/HamiltonPublicHealth/posts/314933521556577/" },
    ],
  },
  {
    slug: "camh-social-campaign",
    title: "Concept: CAMH Social Campaign",
    context: "Personal Design",
    description:
      "There's a social media trend where every group chat has \"the girl with the list,\" the friend keeping a notes-app list of every pregnancy symptom nobody warns you about, shared woman to woman whenever someone's expecting. This is my unaffiliated concept for how CAMH's womenmind community could fill a virtual seminar on pregnancy and women's brain health, built on the real research of CAMH neuroscientist Dr. Liisa Galea. The campaign starts from that familiar pregnancy list that rocked the internet, then walks people into what the science actually says.\n\nThe package works like a real rollout. A communications plan sets the audience, message, and channel strategy, and three designed posts carry it: an Instagram and LinkedIn carousel that answers the list with notes-app cards of actual neuroscience, an event flyer built from the list itself, and a scripted short-form reel anchored on one stat, that only 3% of neuroscience studies have ever focused on the female brain. My science background did the translating; the internet did the hook. All three pieces are in the media below.",
    type: "campaigns",
    featured: true,
    display: { lead: "CAMH Social ", accent: "Campaign" },
    blurb: "A campaign that starts from the viral pregnancy list and walks people into the neuroscience.",
    caseMeta: ["CAMH social campaign", "Personal concept", "3-post rollout"],
    chips: ["Comms plan", "3-post rollout"],
    heroPhoto: { src: "/images/projects/camh-social-campaign.png", alt: "CAMH social campaign concept", fit: true },
    tags: ["Creative Design", "Implementation"],
    image: "/images/projects/camh-social-campaign.png",
    imagePosition: "50% 50%",
    impact: [
      "Science communication concept",
      "Comms plan + 3-post rollout",
      "Designed and written solo",
    ],
    extraFiles: [
      { label: "Carousel Post: Before You Call The Girl With The List", url: "/files/projects/camh-carousel-post1.pdf" },
      { label: "Communications & Social Media Plan", url: "/files/projects/camh-comms-plan.pdf" },
      { label: "Event Flyer Post", url: "/files/projects/camh-event-flyer-post2.pdf" },
    ],
  },
  {
    slug: "mcmaster-community-fridge",
    title: "The McMaster Community Fridge",
    context: "McMaster Student Wellness Centre",
    description:
      "Behind Mills Library on McMaster's campus sat a fridge, a freezer, and a pantry that asked no questions. The McMaster Community Fridge provided free, accessible food and essential products to anyone who needed them, 24 hours a day, seven days a week. You took what you needed or left what you could, anonymously. No forms, no ID, no proof of need. Stocked through donations with fresh produce, unopened packaged meals, canned goods, personal hygiene products, and even pet food, it was mutual aid in its simplest form: support placed where people already were, with dignity built into the design.\n\nDuring my time at the Student Wellness Centre, I supported the fridge by documenting content and promoting the project, keeping it visible on campus and to the wider Hamilton community. I also occasionally pitched in with the health promotion team on restocking donated items, which came with the practical side of community food safety: fresh and sealed goods in, raw meat, homemade meals, and expired items out.\n\nThe fridge no longer operates, but it served many students during its time and supported them while they navigated their academic careers. This project was never abstract for me. I studied the social determinants of health, the conditions people are born into, live in, and study under that shape their wellbeing long before a clinic ever gets involved, and food security sits near the top of that list. A student who does not know where their next meal is coming from carries that into every lecture, every exam, every deadline. Food scarcity works quietly, showing up as slipping grades, strained mental health, and isolation long before it ever shows up in a health record. The fridge answered that determinant directly: it put food within reach, upstream of the crisis, without asking anyone to prove they were struggling. I personally knew students who benefited from it. That is what accessible design looks like when it is real, and it is why this project held a special place in my heart.",
    type: "programs",
    listNote: "Community program",
    tags: ["Creative Design", "Partnerships", "Implementation"],
    image: "/images/projects/mcmaster-community-fridge.jpg",
    imagePosition: "50% 50%",
    impact: [
      "Served the campus 24/7, fully anonymous",
      "Fridge, freezer + pantry behind Mills Library",
      "Campus and Hamilton community visibility",
    ],
    extraLinks: [
      { label: "McMaster News: Meet McMaster's Community Fridge", url: "https://news.mcmaster.ca/meet-mcmasters-community-fridge/" },
      { label: "Instagram: @mcmastercommunityfridge", url: "https://www.instagram.com/mcmastercommunityfridge/" },
      { label: "Video: 60 Seconds, McMaster Community Fridge", url: "https://www.youtube.com/watch?v=kMgKbi5HYvU" },
    ],
  },
  {
    slug: "larger-than-life",
    title: "Content & Events Strategist",
    context: "Freelance, Larger Than Life",
    description:
      "I started working with the creative and events collective \"Larger Than Life\" in October, initially developing social media campaigns for their December events. That work grew into supporting event operations directly, including venue inspections, merchandise acquisition and disbursement, and talent coordination, as they build out a creative landscape in Accra. Now the team is working with creatives across Ghana, London, and North America on upcoming projects that will give creatives a larger platform and visibility. My role spans content scripting, research, and planning, tying content strategy directly into event promotion.\n\nSince October, the LTL Instagram account has grown from 200 to over 1,100 followers, with 97K views in the last 90 days and accounts reached organically up 71.5%. Over 75% of that reach came from outside the existing follower base. That growth has shown up in real outcomes: 4 successful events in Accra during our debut \"Detty December\" season, and 3 nearly sold out upcoming events in the US during FIFA season.\n\nI also designed and built the LTL website.",
    type: "campaigns",
    initials: "LL",
    listNote: "Events and content",
    tags: ["Creative Design", "Partnerships", "Implementation", "Continuous Improvement"],
    image: "/images/projects/ltl-logo.png",
    imagePosition: "50% 50%",
    impact: ["200 → 1,100 followers", "97K views in 90 days", "+71.5% organic reach"],
    extraLinks: [
      { label: "Website: ltlforever.com", url: "https://ltlforever.com/" },
      { label: "Instagram: @ltlforevr", url: "https://www.instagram.com/ltlforevr?igsh=aHY2bmhsa3o1dGpt" },
      { label: "Scripting & Content Direction", url: "https://www.instagram.com/reel/DY0f-23Kkq5/?igsh=dncyZjRscXhmd2t1" },
    ],
  },
  {
    slug: "intergenerational-cookbook-program",
    title: "Intergenerational Cookbook Program",
    context: "Skills For Change (Non-Profit)",
    description:
      "Food is how culture survives, and this program turned that into a working classroom. Over 8 hybrid sessions, the Intergenerational Cookbook Program brought Black youth and seniors together around African and African Diaspora foodways: in-person cooking sessions at Tropicana Community Services in Scarborough, storytelling circles, community outings to local markets, and food justice conversations. Seniors passed down culinary heritage and youth carried it forward, while I coordinated program logistics and the data tracking behind our impact reporting alongside another program facilitator.\n\nThe program culminated in a collaborative cookbook zine of recipes, stories, and food history. Participants created and submitted their recipes; I designed and illustrated the entire e-book in Canva. The program was funded by the Ontario Ministry for Seniors and Accessibility and delivered with Tropicana Community Services. The book is linked below.",
    type: "programs",
    listNote: "Program and zine design",
    tags: ["Creative Design", "Partnerships", "Implementation", "Continuous Improvement"],
    image: "/images/projects/intergenerational-cookbook-program.png",
    imagePosition: "50% 50%",
    link: "https://simplebooklet.com/sfclilainie#page=1",
    impact: [
      "Designed + illustrated the zine",
      "8 hybrid sessions",
      "Recipes from participants",
    ],
  },
  {
    slug: "mcmaster-black-yearbook",
    title: "McMaster Inaugural Black Student Year Book",
    context: "Black Student Success Centre (BSSC)",
    description:
      "As one of three photographers on McMaster's first-ever Black Student Yearbook, I helped capture and edit portraits for the 2024 graduating class under a tight production timeline, coordinating closely with the yearbook team to make sure as many graduates as possible were represented before the deadline. Using Lightroom, Canva, and Photoshop, I worked directly with the editor to shape design elements throughout the book, helping bring a shared vision to life: a project meant to highlight Black excellence and set a precedent for what the student body could build when talent came together.",
    type: "campaigns",
    listNote: "Design and photography",
    tags: ["Creative Design", "Partnerships", "Implementation", "Continuous Improvement"],
    image: "/images/projects/mcmaster-black-yearbook.png",
    imagePosition: "50% 30%",
    link: "https://issuu.com/blackstudentyearbook/docs/bssc_yearbook_9_",
    impact: ["Inaugural edition", "Class of 2024", "Design + photography"],
    extraImages: [
      { src: "/images/projects/mcmaster-yearbook-subteam-bts.jpg", label: "Sub-team BTS" },
      { src: "/images/projects/mcmaster-yearbook-raw-shot.jpg", label: "Raw Image Shot by Lilainie" },
      { src: "/images/projects/mcmaster-yearbook-edited-spread.jpg", label: "Edited Spread" },
    ],
  },
  {
    slug: "brainstorm-africa",
    title: "Media and Content Strategist",
    context: "Brainstorm Africa",
    description:
      "I craft stories people care about and engineer the distribution channels that bring them to life. Whether it's tapping into local culture to reignite love for a beloved food brand, launching accessible luxury in West Africa, or making digital healthcare feel warm and human, my focus is always on clarity, resonance, and reach. I've built brand identities, content calendars, and channel strategies that transform quiet ideas into household names. Click below to explore highlighted work.",
    type: "campaigns",
    listNote: "Brand and social content",
    tags: ["Creative Design", "Partnerships", "Implementation", "Continuous Improvement"],
    image: "/images/projects/brainstorm-africa.png",
    imagePosition: "50% 50%",
    impact: ["Brand Strategy", "Social Content", "Visual Direction"],
    extraLinks: [
      { label: "Zurii Eyewear", url: "https://www.brainstormafrica.com/case-zurii-eyewear.html" },
      { label: "Koffee Lounge", url: "https://www.brainstormafrica.com/case-koffee-lounge.html" },
      { label: "Opal Wellness", url: "https://www.brainstormafrica.com/case-opal-wellness.html" },
    ],
  },
  {
    slug: "care-that-travels",
    title: "Care that travels",
    context: "The Lab",
    description:
      "A record people carry between countries, where every entry shows which clinician confirmed it.",
    type: "lab",
    display: { lead: "Care that ", accent: "travels" },
    initials: "CT",
    listNote: "Concept, in research",
    status: "Concept \u00b7 in research",
    tags: ["Research", "Service design", "AI prototyping", "Claim checking"],
    cta: { label: "Request a walkthrough", href: "mailto:lilainiea@gmail.com?subject=Care%20that%20travels%20walkthrough" },
    note: "Walkthroughs by email.",
  },
  {
    slug: "paper-trail",
    title: "Paper trail",
    context: "The Lab",
    description:
      "A second brain for your working life.",
    type: "lab",
    display: { lead: "Paper ", accent: "trail" },
    initials: "PT",
    listNote: "In testing",
    status: "In testing",
    tags: ["Product design", "AI prototyping"],
  },
];

export function getProject(slug: string): Project {
  const project = projects.find((p) => p.slug === slug);
  if (!project) throw new Error(`Unknown project: ${slug}`);
  return project;
}
