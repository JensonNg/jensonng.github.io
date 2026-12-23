import { ArrowRight, Camera } from "lucide-react";
import { Link, Navigate } from "react-router-dom";
import { ContactCTA } from "../components/ContactCTA";
import { RichText } from "../components/RichText";
import { hasPhotography, isDraftSeries, photoSeries, type Photo, type PhotoSeries, type PhotoShape } from "../data/photography";

const SHAPE_CLASS: Record<PhotoShape, string> = {
  portrait: "aspect-[4/5]",
  square: "aspect-square",
  landscape: "aspect-[3/2]",
};

function Frame({ photo, eager }: { photo: Photo; eager: boolean }) {
  // Empty frames are a working aid: they never reach the live site.
  if (!photo.src && !import.meta.env.DEV) return null;

  return (
    <li className={photo.shape === "landscape" ? "col-span-2" : ""}>
      <figure className="m-0">
        {photo.src ? (
          <img
            src={photo.src}
            alt={photo.alt}
            loading={eager ? "eager" : "lazy"}
            className={`w-full rounded-xl bg-surface-2 object-cover ${SHAPE_CLASS[photo.shape]}`}
          />
        ) : (
          <div
            className={`flex w-full flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-muted-foreground/50 bg-surface-2 p-4 text-center ${SHAPE_CLASS[photo.shape]}`}
          >
            <Camera aria-hidden="true" className="size-5 text-muted-foreground" />
            <p className="m-0 max-w-[28ch] text-xs leading-relaxed text-muted-foreground sm:text-sm">{photo.alt}</p>
          </div>
        )}
        {photo.caption && <figcaption className="pt-2 text-xs text-muted-foreground">{photo.caption}</figcaption>}
      </figure>
    </li>
  );
}

function Series({ series, first }: { series: PhotoSeries; first: boolean }) {
  const titleId = `${series.slug}-title`;
  return (
    <section id={series.slug} aria-labelledby={titleId} className="scroll-mt-20 border-t border-border py-16 md:py-24">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-14">
        {/* The words stay beside the photos on desktop, never on top of them. */}
        <div className="space-y-4 self-start lg:sticky lg:top-28">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-ink">
            <RichText text={series.meta} />
            {isDraftSeries(series) && <span className="ml-2 text-destructive">Draft</span>}
          </p>
          <h2 id={titleId} className="text-3xl font-medium leading-[1.1] md:text-[44px]">
            {series.title}
          </h2>
          <p className="max-w-prose text-base leading-relaxed text-muted-foreground md:text-lg">
            <RichText text={series.statement} />
          </p>
          {series.credits && <p className="max-w-prose text-sm leading-6 text-muted-foreground">{series.credits}</p>}
          {series.link && (
            <Link
              to={series.link.to}
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand-ink underline-offset-4 hover:underline"
            >
              {series.link.label} <ArrowRight className="size-4" />
            </Link>
          )}
        </div>
        <ul className="m-0 grid list-none grid-cols-2 gap-2 p-0 sm:gap-4">
          {series.photos.map((photo, i) => (
            <Frame key={i} photo={photo} eager={first && i === 0} />
          ))}
        </ul>
      </div>
    </section>
  );
}

export function PhotographyPage() {
  if (!hasPhotography) return <Navigate to="/projects" replace />;

  return (
    <main className="pt-24">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <header className="space-y-5 pb-12 pt-10 md:pb-16 md:pt-14">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-ink">Photography</p>
          <h1 className="max-w-4xl text-4xl font-medium leading-[1.1] sm:text-5xl md:text-7xl">
            Shot on the phone in my pocket
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            No studio, no crew. Real places, food and people, in the light that was there.
          </p>
          {photoSeries.length > 1 && (
            <nav aria-label="Photo series" className="flex flex-wrap gap-2 pt-3">
              {photoSeries.map((s) => (
                <a
                  key={s.slug}
                  href={`#${s.slug}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-border bg-card px-5 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                >
                  {s.title}
                </a>
              ))}
            </nav>
          )}
        </header>

        {photoSeries.map((s, i) => (
          <Series key={s.slug} series={s} first={i === 0} />
        ))}
      </div>

      <ContactCTA title="Need photos like these?" lead="Tell me about the place, the people and what the photos are for." />
    </main>
  );
}
