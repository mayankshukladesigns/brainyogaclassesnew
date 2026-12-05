/*
 * /gallery media, in the design's order (generators/gallery.py MEDIA; the
 * live gallery's files). Photos and video posters were copied with
 * scripts/import-images.mjs and videos with scripts/strip-video-metadata.mjs,
 * so no location or camera data is published. Captions never name a child.
 */
export type GalleryPhoto = { kind: "photo"; src: string; width: number; height: number; title: string };
export type GalleryVideo = { kind: "video"; src: string; poster: string; title: string };
export type GalleryItem = GalleryPhoto | GalleryVideo;

const photo = (file: string, width: number, height: number, title: string): GalleryPhoto => ({
  kind: "photo",
  src: file.startsWith("/") ? file : `/images/gallery/${file}.webp`,
  width,
  height,
  title,
});
const video = (file: string, title: string): GalleryVideo => ({
  kind: "video",
  src: `/videos/gallery/${file}.mp4`,
  poster: `/images/gallery/videos/${file}.webp`,
  title,
});

/** Video posters are 640×1138 (portrait phone videos). */
export const VIDEO_POSTER = { width: 640, height: 1138 } as const;

export const galleryItems: readonly GalleryItem[] = [
  video("brain-yoga-activity", "Interactive Brain Yoga activity"),
  video("maths-practice", "Maths practice and focus"),
  video("abacus-session", "Abacus and quick calculation session"),
  video("writing-session", "Writing improvement session"),
  video("skill-training", "Interactive learning and skill training"),
  photo("olympiad-achievers", 720, 960, "Abacus Olympiad achievers"),
  photo("abacus-olympiad-1", 1200, 582, "Abacus Olympiad winners with their certificates"),
  photo("abacus-olympiad-2", 1200, 582, "Proud achievers with certificates"),
  photo("abacus-olympiad-3", 1200, 582, "Abacus Olympiad participants"),
  photo("abacus-olympiad-4", 1200, 582, "Students with medals and certificates"),
  photo("olympiad-stage", 640, 427, "On stage at the Abacus Olympiad"),
  photo("olympiad-group", 370, 220, "Abacus Olympiad group photo"),
  photo("prize-distribution", 370, 220, "Prize distribution ceremony"),
  photo("award-ceremony", 370, 220, "Award ceremony"),
  photo("founder-with-students-1", 960, 720, "Fun moments with Sumaan ma’am"),
  photo("founder-with-students-2", 960, 720, "Smiles in class"),
  photo("group-activity", 1200, 900, "Our Brain Yoga family"),
  photo("team-activity-1", 1080, 524, "Celebrating our achievers"),
  photo("team-activity-2", 960, 720, "Happy learners"),
  photo("parents-workshop", 960, 640, "Educators and parents at an Abacus event"),
  photo("student-note", 538, 960, "Words of appreciation"),
  photo("science-activity", 1200, 800, "Hands-on science activity"),
  photo("classroom-group-work", 1200, 800, "Group work in class"),
  photo("our-story", 1200, 1293, "Our story - who we are"),
  photo("our-ideology", 1200, 799, "Our ideology and teaching vision"),
  photo("learning-space", 810, 412, "Hands-on learning materials"),
  photo("why-choose-us", 360, 240, "Learning through play"),
  photo("/images/classroom-4.webp", 800, 538, "Play-based learning for toddlers"),
];

export const galleryMeta = {
  title: "Gallery | Brain Yoga Classes, Raj Nagar Extension",
  description:
    "Explore moments of learning, creativity and achievement through our classrooms, workshops and student activities at Brain Yoga Classes.",
} as const;
