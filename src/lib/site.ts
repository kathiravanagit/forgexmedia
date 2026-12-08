export const site = {
  name: "Forgexmedia",
  legal: "Forgexmedia Digital Marketing",
  tagline: "Digital marketing & personal branding",
  description:
    "Forgexmedia is a digital marketing and personal branding studio for founders, experts and small teams that want to grow online.",
  phoneDisplay: "+91 90037 73691",
  whatsappNumber: "919003773691",
  whatsappMessage:
    "Hi Forgexmedia, I'd like to discuss a growth strategy for my business.",
  email: "forgexmedia123@gmail.com",
  location: "Pondicherry",
  bookingLabel: "Book your strategy call",
  copyrightYear: 2026,
  socials: [
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "YouTube", href: "#" },
  ],
};

export type SiteForm = {
  n: string;
  name: string;
  blurb: string;
  formId: string;
  // Height of the frame, in px, measured from the form itself so the whole
  // form is visible without a second scrollbar inside the frame.
  frameHeight: number;
};

// Both forms are embedded on the contact page, each in its own card.
export const googleForms: SiteForm[] = [
  {
    n: "01",
    name: "Send an enquiry",
    blurb:
      "The short version: who you are, what you need, and how we should reach you.",
    formId: "1FAIpQLSemNJfWKpuSUB22DYYsxqAqg7cD2OBLLs9TW1jgZ972y8oGYQ",
    frameHeight: 2010,
  },
  {
    n: "02",
    name: "Connect with us",
    blurb: "Fill this in and we will reach out to you, usually within one working day.",
    // This id answers "file does not exist" now, so the frame only needs the
    // height of Google's error page until it is replaced.
    formId: "1FAIpQLSe20HGkOHE1tBnVJBwSLItGYvcSZJBPq4RFaYTps6Y9fSIl9g",
    frameHeight: 440,
  },
];

export function formViewUrl(form: SiteForm) {
  return `https://docs.google.com/forms/d/e/${form.formId}/viewform`;
}

export function formEmbedUrl(form: SiteForm) {
  return `${formViewUrl(form)}?embedded=true`;
}

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const whatsappHref = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
  site.whatsappMessage,
)}`;

export const booking = {
  hours: "7:00 – 10:00 pm IST",
  note: "Every day · 30-minute calls",
  timezone: "Asia/Kolkata",
  times: [
    "7:00 pm",
    "7:30 pm",
    "8:00 pm",
    "8:30 pm",
    "9:00 pm",
    "9:30 pm",
  ],
  types: ["Google Meet", "Phone call"] as const,
  services: ["Personal Branding", "Digital Marketing"],
};

export const stats = [
  { value: 8, suffix: "", label: "Core services", note: "one connected team" },
  { value: 6, suffix: "", label: "Call slots a day", note: "7–10 pm IST" },
  { value: 30, suffix: " min", label: "Strategy calls", note: "free, no deck" },
];

export type Service = {
  n: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
};

export const services: Service[] = [
  {
    n: "01",
    slug: "personal-branding",
    title: "Personal Branding",
    tagline: "Make people remember you.",
    description:
      "We help you decide how you want to be seen and what makes you different. Then we shape your story, your style and your message, so you look and sound the same everywhere.",
    deliverables: [
      "Your brand message and target audience",
      "Your story and bio",
      "How your brand should sound",
      "Your look: colours, fonts and style",
    ],
  },
  {
    n: "02",
    slug: "content-creation",
    title: "Content Creation",
    tagline: "Views, reach and real leads.",
    description:
      "We plan and write posts that get seen and bring people to you - views, reach and actual enquiries, not just likes.",
    deliverables: [
      "A 3-month content plan",
      "Topic ideas",
      "Video scripts and captions",
      "Posts written for you",
    ],
  },
  {
    n: "03",
    slug: "video-editing",
    title: "Video Editing",
    tagline: "Videos people actually watch.",
    description:
      "We edit your videos to be clear, fast and eye-catching. One long video can become many short ones for Instagram, YouTube and more.",
    deliverables: [
      "Reels and short videos",
      "Long videos and podcasts",
      "Subtitles, music and colour correction",
      "Thumbnails",
    ],
  },
  {
    n: "04",
    slug: "photo-video-shoots",
    title: "Professional Shoots",
    tagline: "Creative shoots, not a talking head.",
    description:
      "We shoot with professional cameras and a creative plan: real people, real movement and real places. Not a static setup in one room like most agencies.",
    deliverables: [
      "Shoot concept and plan",
      "Location, styling and shot list",
      "Direction on the day",
      "Edited clips and frames",
    ],
  },
  {
    n: "05",
    slug: "social-media-management",
    title: "Social Media Management",
    tagline: "Your pages, handled end to end.",
    description:
      "We take over your social media completely - planning, posting, replies and reporting. You do not have to think about it.",
    deliverables: [
      "Monthly posting calendar",
      "Posting and scheduling",
      "Replies to comments and messages",
      "Monthly report",
    ],
  },
  {
    n: "06",
    slug: "analytics-reports",
    title: "Analytics & Reports",
    tagline: "Know what's working.",
    description:
      "We track what your website and pages actually do, then send one clear report every month: what worked and what to change.",
    deliverables: [
      "Tracking setup",
      "One simple dashboard",
      "Monthly summary report",
      "Suggestions to improve",
    ],
  },
  {
    n: "07",
    slug: "marketing-growth-plan",
    title: "Marketing Plan",
    tagline: "A clear plan to get more customers.",
    description:
      "We look at what you sell, who you sell to and your budget. Then we give you a step-by-step plan to grow.",
    deliverables: [
      "Review of your current marketing",
      "Plan for what to offer and where to promote",
      "Ad budget and goals",
      "90-day action plan",
    ],
  },
  {
    n: "08",
    slug: "website-design-development",
    title: "Website Design & Development",
    tagline: "A website that brings you leads.",
    description:
      "We build a fast, clear website that turns visitors into enquiries - and tells you where those enquiries came from.",
    deliverables: [
      "Page layout and content",
      "Custom design",
      "Website build with easy editing",
      "SEO and Google Analytics setup",
    ],
  },
];

export const differentiators = [
  {
    n: "01",
    title: "We learn your business first.",
    body: "Before we plan a single post, we sit with you. What you sell, who buys it, what it costs in your market, and where you really stand today.",
  },
  {
    n: "02",
    title: "We look at your market and prices.",
    body: "We check what others in your field charge and how they present themselves, so your position makes sense next to the real alternatives your customer is comparing.",
  },
  {
    n: "03",
    title: "We decide the position, then the content.",
    body: "Only after that do we decide how you should be seen. Every post, page and video follows that one decision instead of guessing week by week.",
  },
  {
    n: "04",
    title: "One team, start to finish.",
    body: "Strategy, content, shoots, social media and ads sit with the same small team. Nothing gets handed to a stranger halfway through.",
  },
  {
    n: "05",
    title: "Reports you can actually use.",
    body: "Every month you get what worked, what did not, and the three things we are changing next. No 40-slide deck, and no numbers that only look good.",
  },
];

export const faqs = [
  {
    q: "Who do you usually work with?",
    a: "Founders, consultants, clinics and small teams with real expertise and something worth saying. If you are good at what you do but hard to find online, we can help.",
  },
  {
    q: "How long is a typical engagement?",
    a: "Brand and website work runs 4–8 weeks. Content and growth plans are monthly, with a minimum of three months so the work has time to show results.",
  },
  {
    q: "When can we have the call?",
    a: "Strategy calls run every day between 7:00 and 10:00 pm IST, in 30-minute slots. Pick a time on the contact page and choose Google Meet or a phone call.",
  },
  {
    q: "Do you work with businesses outside Pondicherry?",
    a: "Yes. We work with clients across India. Calls happen on Google Meet or by phone, and work is shared online, so distance is not a barrier.",
  },
  {
    q: "What does a strategy call involve?",
    a: "Thirty minutes, no deck. We ask about the business, look at what you have published, and tell you honestly whether we are the right fit - and what we would do first.",
  },
];
