/**
 * Photo series, shown at /photography.
 *
 * Drafts live in the `drafts` list and only show in `npm run dev`. While no
 * series is published, the live site has no Photography page at all: no menu
 * link, no sitemap entry, no llms.txt line.
 *
 * To publish a series:
 * 1. Export 5-8 photos as .webp, about 1600px on the long side, into
 *    `src/images/photography/<slug>/`. Remove location data on export.
 * 2. Import them at the top of this file and add `src` to each photo. Replace
 *    `alt` with a description of the actual photo.
 * 3. Replace every [[note]], then move the entry to the `published` list.
 *
 * Get permission from anyone who can be recognised, and credit partners.
 */

export type PhotoShape = "portrait" | "landscape" | "square";

export interface Photo {
  /** Leave out while the photo is missing: dev shows a placeholder frame */
  src?: string;
  /** Placeholder: what to shoot. Published: what the photo shows, for screen readers */
  alt: string;
  /** portrait 4:5 and square take half the width, landscape 3:2 takes all of it */
  shape: PhotoShape;
  caption?: string;
}

export interface PhotoSeries {
  slug: string;
  title: string;
  /** Place and year, e.g. "Stockholm · 2026" */
  meta: string;
  /** One or two sentences: the idea, not the equipment */
  statement: string;
  credits?: string;
  link?: { label: string; to: string };
  photos: Photo[];
}

const published: PhotoSeries[] = [];

// `import.meta.env.DEV` is false in the production build, so this whole list is removed from it.
const drafts: PhotoSeries[] = import.meta.env.DEV ? [
  {
    slug: "one-afternoon",
    title: "One Afternoon",
    meta: "Stockholm · 2026",
    statement: "A bakeshop that exists for a few hours in someone else's space, then packs up and disappears.",
    credits: "Bakes and brand by Melt'd, at Bollos Bakery, No.92 Tea House and A.B.Café.",
    link: { label: "Read the Melt'd case study", to: "/work/meltd-pop-up-bakeshop" },
    photos: [
      { shape: "landscape", alt: "The empty corner of the venue before set-up" },
      { shape: "portrait", alt: "Hands placing the first bakes on display" },
      { shape: "portrait", alt: "Close-up of one bun in window light" },
      { shape: "landscape", alt: "The queue, seen from behind the counter" },
      { shape: "portrait", alt: "A paper bag changing hands" },
      { shape: "portrait", alt: "Empty trays at the end of the day" },
    ],
  },
  {
    slug: "tideline",
    title: "Tideline",
    meta: "Stockholm · [[year]]",
    statement: "Where the city meets its water, and what each one leaves behind on the other.",
    photos: [
      { shape: "landscape", alt: "A ferry crossing in low winter light" },
      { shape: "portrait", alt: "Ice against a quay wall" },
      { shape: "portrait", alt: "A swimmer's towel and shoes on the dock" },
      { shape: "landscape", alt: "The waterline, with the city small behind it" },
      { shape: "square", alt: "Something washed up, photographed from above" },
      { shape: "square", alt: "Something growing on a rope or a hull" },
    ],
  },
  {
    slug: "hai-que",
    title: "Hai Quê",
    meta: "Vietnam and Sweden · [[years]]",
    statement: "Two homes, side by side. Each pair shows the same small moment in Vietnam and in Sweden.",
    photos: [
      { shape: "portrait", alt: "Vietnam: morning coffee on the street", caption: "Vietnam" },
      { shape: "portrait", alt: "Sweden: morning coffee by a window", caption: "Sweden" },
      { shape: "portrait", alt: "Vietnam: the way to work", caption: "Vietnam" },
      { shape: "portrait", alt: "Sweden: the way to work", caption: "Sweden" },
      { shape: "portrait", alt: "Vietnam: a table after dinner", caption: "Vietnam" },
      { shape: "portrait", alt: "Sweden: a table after dinner", caption: "Sweden" },
    ],
  },
  {
    slug: "second-life",
    title: "Second Life",
    meta: "[[place]] · [[year]]",
    statement: "Things that were nearly thrown away, and the people who decided otherwise.",
    photos: [
      { shape: "landscape", alt: "A repair bench with work in progress" },
      { shape: "portrait", alt: "Hands mending something" },
      { shape: "portrait", alt: "Close-up of a visible repair" },
      { shape: "square", alt: "A flea market table from above" },
      { shape: "square", alt: "The object back in use" },
    ],
  },
  {
    slug: "people-at-work",
    title: "People at Work",
    meta: "Stockholm · [[years]]",
    statement: "Bakers, trainers and makers, photographed where they work and in the light that was there.",
    photos: [
      { shape: "portrait", alt: "A portrait by a window, looking at the camera" },
      { shape: "portrait", alt: "The same person, absorbed in the work" },
      { shape: "landscape", alt: "The whole workspace, with the person small in it" },
      { shape: "square", alt: "Close-up of tools or hands" },
      { shape: "square", alt: "A laugh between tasks" },
    ],
  },
] : [];

/** Series visible in this build: drafts only show in `npm run dev`. */
export const photoSeries: PhotoSeries[] = [...published, ...drafts];

/** The page, menu links and sitemap entry only exist when there is something to show. */
export const hasPhotography = photoSeries.length > 0;

export function isDraftSeries(series: PhotoSeries): boolean {
  return drafts.includes(series);
}
