/*
 * Local photos (public/images). Sizes are the files' real pixel sizes, so
 * next/image reserves the right space and nothing shifts while loading.
 * Every file was copied with scripts/import-images.mjs (EXIF/XMP removed).
 * Alt text describes what is in the photo; decorative uses pass alt="".
 */
export type Photo = { src: string; width: number; height: number; alt: string };

export const photos = {
  hero: {
    src: "/images/hero-founder-with-students.webp",
    width: 1448,
    height: 1086,
    alt: "Sumaan Rastogi with her students at Brain Yoga Classes",
  },
  founder: {
    src: "/images/founder-sumaan-rastogi.webp",
    width: 700,
    height: 700,
    alt: "Sumaan Rastogi, founder of Brain Yoga Classes",
  },
  classroom1: {
    src: "/images/classroom-1.webp",
    width: 800,
    height: 388,
    alt: "Students with their Abacus certificates",
  },
  selfie: {
    src: "/images/gallery/founder-with-students-1.webp",
    width: 960,
    height: 720,
    alt: "Sumaan Rastogi taking a selfie with her students",
  },
  achievers: {
    src: "/images/gallery/olympiad-achievers.webp",
    width: 720,
    height: 960,
    alt: "Students at the Abacus Olympiad",
  },
  stage: {
    src: "/images/gallery/olympiad-stage.webp",
    width: 640,
    height: 427,
    alt: "Students on stage at the Abacus Olympiad",
  },
  olympiadGroup: {
    src: "/images/gallery/abacus-olympiad-1.webp",
    width: 1200,
    height: 582,
    alt: "A group of students at the Abacus Olympiad",
  },
  abacusKid: {
    src: "/images/abacus-kid.webp",
    width: 478,
    height: 597,
    alt: "A boy working through abacus sums",
  },
  abacusClass: {
    src: "/images/abacus-class.webp",
    width: 478,
    height: 597,
    alt: "Children practising on the abacus in class",
  },
  daycare: {
    src: "/images/classroom-4.webp",
    width: 800,
    height: 538,
    alt: "A toddler playing with colourful balls and toys in a bright playroom",
  },
} as const satisfies Record<string, Photo>;
