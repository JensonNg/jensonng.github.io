/**
 * Photo series: covers at /photography, each opening /photography/<slug>.
 * The first photo is the cover, so lead with a strong upright one.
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

import dressArches from "../images/photography/days-worth-dressing-up-for/01-arches.webp";
import dressLamp from "../images/photography/days-worth-dressing-up-for/02-lamp.webp";
import dressHands from "../images/photography/days-worth-dressing-up-for/03-hands.webp";
import dressInstantPhoto from "../images/photography/days-worth-dressing-up-for/04-instant-photo.webp";
import dressStairs from "../images/photography/days-worth-dressing-up-for/05-stairs.webp";
import dressDoorway from "../images/photography/days-worth-dressing-up-for/06-doorway.webp";
import dressBench from "../images/photography/days-worth-dressing-up-for/07-bench.webp";
import dressTable from "../images/photography/days-worth-dressing-up-for/08-table.webp";
import romeColumns from "../images/photography/rome-in-stone/01-columns.webp";
import romeHall from "../images/photography/rome-in-stone/02-hall.webp";
import romeCross from "../images/photography/rome-in-stone/03-cross.webp";
import waterDusk from "../images/photography/still-water/01-dusk.webp";
import waterCastle from "../images/photography/still-water/02-castle.webp";
import waterLake from "../images/photography/still-water/03-lake.webp";
import waterKayak from "../images/photography/still-water/04-kayak.webp";
import darkToast from "../images/photography/after-dark/01-toast.webp";
import darkTable from "../images/photography/after-dark/02-table.webp";
import darkCocktail from "../images/photography/after-dark/03-cocktail.webp";
import darkSpread from "../images/photography/after-dark/04-spread.webp";
import seasonAutumn from "../images/photography/a-table-for-every-season/01-autumn.webp";
import seasonRolls from "../images/photography/a-table-for-every-season/02-rolls.webp";
import seasonChristmas from "../images/photography/a-table-for-every-season/03-christmas.webp";
import seasonNapkin from "../images/photography/a-table-for-every-season/04-napkin.webp";
import seasonTulips from "../images/photography/a-table-for-every-season/05-tulips.webp";

export type PhotoShape = "portrait" | "landscape" | "square";

export interface Photo {
  /** Leave out while the photo is missing: dev shows a placeholder frame */
  src?: string;
  /** Placeholder: what to shoot. Published: what the photo shows, for screen readers */
  alt: string;
  /** portrait 3:4, square 1:1 or landscape 4:3 */
  shape: PhotoShape;
  /** Width / height, only for photos cropped to something else */
  ratio?: number;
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

const published: PhotoSeries[] = [
  {
    // The people in these photos agreed to be shown, without names. Keep names out
    // of captions, alt text and file names.
    slug: "days-worth-dressing-up-for",
    title: "Days Worth Dressing Up For",
    meta: "Stockholm · 2026",
    statement: "Portraits of people on the days they want to remember, starting with a wedding in low November sun.",
    photos: [
      { src: dressArches, shape: "portrait", alt: "A couple in wedding clothes face each other under a row of tall stone arches" },
      { src: dressLamp, shape: "portrait", alt: "The couple stand together beneath a glowing shell-shaped wall lamp" },
      { src: dressHands, shape: "portrait", alt: "Close-up of the couple holding hands while the officiant reads from an open folder" },
      { src: dressInstantPhoto, shape: "portrait", alt: "The couple hold an instant photo of themselves towards the camera, their faces soft behind it" },
      { src: dressStairs, shape: "portrait", alt: "The couple embrace at the foot of a wide stone staircase, lit from one side" },
      { src: dressDoorway, shape: "portrait", alt: "The bride, in a white ao dai and veil, smiles up at the groom beside a doorway" },
      { src: dressBench, shape: "portrait", alt: "The couple rest on a long leather bench, her head on his shoulder and their eyes closed" },
      { src: dressTable, shape: "portrait", alt: "A dinner table laid with white candles, tulle, pearls, eucalyptus and dark green plates" },
      // Still to come: a couple before their wedding, and a birthday.
    ],
  },
  {
    slug: "rome-in-stone",
    title: "Rome in Stone",
    meta: "Rome · 2025",
    statement: "Three old buildings, photographed from low down, the way you meet them on foot.",
    photos: [
      { src: romeColumns, shape: "portrait", alt: "The columns and carved front of the Pantheon, seen from below against a cloudy sky" },
      { src: romeHall, shape: "portrait", ratio: 1156 / 1600, alt: "A flight of steps under a carved vault, leading up to a statue of a winged figure with four horses" },
      { src: romeCross, shape: "portrait", ratio: 1379 / 1600, alt: "A tall dark cross inside the Colosseum under a grey sky" },
    ],
  },
  {
    slug: "still-water",
    title: "Still Water",
    meta: "Summer 2022",
    statement: "Lakes, ponds and slow afternoons in a kayak.",
    photos: [
      { src: waterDusk, shape: "square", alt: "A picnic table and two gulls in silhouette by a lake at dusk, with house lights reflected in the water" },
      { src: waterCastle, shape: "portrait", alt: "A white castle with red domes, mirrored in a pond between green trees" },
      { src: waterLake, shape: "portrait", alt: "A sandy lake shore framed by pine branches, with someone sitting at a picnic table" },
      { src: waterKayak, shape: "portrait", alt: "A person in a life jacket paddling a yellow kayak under trees, seen from behind" },
    ],
  },
  {
    slug: "after-dark",
    title: "After Dark",
    meta: "2025",
    statement: "Dinners and drinks in whatever light the evening had left.",
    photos: [
      { src: darkToast, shape: "portrait", alt: "Two hands touching wine glasses above a funfair at sunset" },
      { src: darkTable, shape: "square", alt: "A dark restaurant table with empty glasses, a menu and one small gold lamp" },
      { src: darkCocktail, shape: "square", alt: "A hand holding a pale cocktail against a window at blue hour" },
      { src: darkSpread, shape: "portrait", alt: "A table covered with small plates of dumplings, kimchi, vegetables and raw beef for grilling" },
    ],
  },
  {
    slug: "a-table-for-every-season",
    title: "A Table for Every Season",
    meta: "2022 - 2025",
    statement: "Autumn leaves, December candles and the first tulips: the year, told by what is on the table.",
    photos: [
      { src: seasonAutumn, shape: "portrait", ratio: 1450 / 1600, alt: "A dinner table decorated with autumn leaves and small pumpkins under a warm lamp" },
      { src: seasonRolls, shape: "portrait", ratio: 1143 / 1600, alt: "Fresh spring rolls around a bowl of dipping sauce, surrounded by autumn leaves" },
      { src: seasonChristmas, shape: "portrait", alt: "A Christmas table with dark plates, white napkins and candles by a window at night" },
      { src: seasonNapkin, shape: "portrait", alt: "A rolled napkin with a silver leaf ring on a dark plate, with candles behind it" },
      { src: seasonTulips, shape: "portrait", alt: "A bunch of red and yellow tulips on a balcony above sparkling water" },
    ],
  },
];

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
