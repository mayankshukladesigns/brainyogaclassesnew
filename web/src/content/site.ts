/*
 * Site-wide facts. Every value here comes from the live site (website/) or the
 * approved design brief. Do not add facts the client has not confirmed.
 */
export const site = {
  name: "Brain Yoga Classes",
  url: "https://brainyogaclassroom.in",
  locale: "en_IN",
  founder: "Sumaan Rastogi",
  phoneDisplay: "+91 98184 23645",
  phoneHref: "tel:+919818423645",
  whatsappHref: "https://wa.me/919818423645",
  email: "brainyogaclassroom@gmail.com",
  address: {
    streetAddress:
      "3BA 610, 6th Floor, Tower 3, River Heights Society, River Heights Rd, Sehani Khurd, Raj Nagar Extension",
    addressLocality: "Ghaziabad",
    addressRegion: "Uttar Pradesh",
    postalCode: "201003",
    addressCountry: "IN",
  },
  /** From the live site's JSON-LD (website/index.html). */
  geo: { latitude: 28.6773121, longitude: 77.4194098 },
  mapsHref: "https://maps.app.goo.gl/bH7ZdZABk1bosk6B9",
  brochureHref: "/Brochure.pdf",
  /** Centre hours from the client (Google Business Profile, 6 Dec 2026). Sunday closed. */
  hours: {
    /** Shown as separate unbreakable pieces (see <Hours>), so a line never breaks inside one. */
    open: ["Mon–Fri 2–7:30 pm", "Sat 12–7 pm"],
    closed: "Sunday closed",
    schema: [
      { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "14:00", closes: "19:30" },
      { days: ["Saturday"], opens: "12:00", closes: "19:00" },
    ],
  },
  socials: [
    { name: "Instagram", href: "https://www.instagram.com/the.brainyoga" },
    { name: "Facebook", href: "https://www.facebook.com/share/1BLQqWdBDm/" },
    { name: "LinkedIn", href: "https://www.linkedin.com/company/brain-yoga-classroom/" },
  ],
  blurb:
    "Brain Yoga Classes is a customized open learning space designed for every child and adult to strengthen thinking, academic foundations, and confidence.",
  defaultTitle:
    "Brain Yoga Classes | Abacus, Vedic Maths & Skill Classes for Kids in Raj Nagar Extension, Ghaziabad",
  defaultDescription:
    "Nurture your child's potential with Brain Yoga Classes in Ghaziabad. From Abacus and Vedic Maths to Spoken English and creative learning, we help children grow into confident and capable learners.",
} as const;
