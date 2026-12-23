import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { isDraftSeries, photoSeries } from "../../data/photography";
import { SectionHeader } from "../SectionHeader";

/** One cover per photo series: swipe sideways on phones, a full row from 1024px. */
export function PhotographyPreview() {
  const covers = photoSeries.filter((s) => !isDraftSeries(s) && s.photos[0]?.src);
  if (covers.length === 0) return null;

  return (
    <section aria-labelledby="photography-title" className="px-4 py-16 md:py-24">
      <div className="container mx-auto max-w-6xl">
        <SectionHeader
          id="photography-title"
          eyebrow="Photography"
          title="Stories in one frame"
          lead="People, places and tables, shot on an iPhone in the light that was there."
          action={
            <Link
              to="/photography"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-5 text-sm font-medium transition-colors hover:border-primary/50 hover:bg-primary/10"
            >
              All photo series <ArrowRight className="size-4" />
            </Link>
          }
        />
        <ul className="-mx-4 flex snap-x scroll-px-4 gap-2 overflow-x-auto px-4 pb-2 lg:mx-0 lg:overflow-visible lg:px-0 lg:pb-0">
          {covers.map((series) => (
            <li key={series.slug} className="w-[62vw] max-w-64 shrink-0 snap-start lg:w-auto lg:max-w-none lg:flex-1 lg:shrink">
              <Link
                to={`/photography/${series.slug}`}
                className="group relative block aspect-[3/4] overflow-hidden rounded-[3px] bg-card focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-primary lg:aspect-[1/2]"
              >
                <img
                  src={series.photos[0].src}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                />
                <span className="photo-caption photo-type absolute inset-x-0 bottom-0 px-3 pb-4 pt-20 text-center text-lg uppercase leading-tight tracking-[0.06em] text-white">
                  {series.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
