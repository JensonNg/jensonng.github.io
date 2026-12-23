import { useEffect } from "react";
import { Camera } from "lucide-react";
import { Link, Navigate } from "react-router-dom";
import { Logo } from "../components/Logo";
import { RichText } from "../components/RichText";
import { hasPhotography, isDraftSeries, photoSeries, type Photo, type PhotoSeries, type PhotoShape } from "../data/photography";

// iPhone proportions, so photos are shown whole instead of cropped.
const SHAPE_CLASS: Record<PhotoShape, string> = {
  portrait: "aspect-[3/4]",
  square: "aspect-square",
  landscape: "aspect-[4/3]",
};

const linkClass = "inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-primary";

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
            className={`w-full bg-card object-cover ${SHAPE_CLASS[photo.shape]}`}
          />
        ) : (
          <div
            className={`flex w-full flex-col items-center justify-center gap-3 border border-dashed border-border p-4 text-center ${SHAPE_CLASS[photo.shape]}`}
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
    <section id={series.slug} aria-labelledby={titleId} className="pb-20 md:pb-32">
      <div className="space-y-3 pb-8 md:pb-10">
        <h2 id={titleId} className="text-2xl font-medium leading-tight md:text-4xl">
          {series.title}
        </h2>
        <p className="max-w-prose text-base leading-relaxed text-muted-foreground">
          <RichText text={series.statement} />
        </p>
        <p className="text-sm text-primary">
          <RichText text={series.meta} />
          {isDraftSeries(series) && <span className="ml-2 text-destructive">Draft</span>}
        </p>
        {series.credits && <p className="max-w-prose text-sm leading-6 text-muted-foreground">{series.credits}</p>}
        {series.link && (
          <Link to={series.link.to} className={linkClass}>
            {series.link.label}
          </Link>
        )}
      </div>
      <ul className="m-0 grid list-none grid-cols-2 gap-1.5 p-0 md:gap-3">
        {series.photos.map((photo, i) => (
          <Frame key={i} photo={photo} eager={first && i < 2} />
        ))}
      </ul>
    </section>
  );
}

/**
 * Stands apart from the rest of the site: always black, whatever theme the
 * visitor uses, with its own small header and footer. Gold is the only colour.
 */
export function PhotographyPage() {
  // Black behind the page too, for when the browser scrolls past its edges.
  useEffect(() => {
    if (!hasPhotography) return;
    document.body.style.backgroundColor = "#000";
    return () => {
      document.body.style.backgroundColor = "";
    };
  }, []);

  if (!hasPhotography) return <Navigate to="/projects" replace />;

  return (
    <div className="dark min-h-screen bg-black text-foreground">
      <div aria-hidden="true" className="h-1.5 bg-primary" />
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <header className="flex items-center justify-between py-5">
          <Link to="/" aria-label="Go to home">
            <Logo size="md" />
          </Link>
          <Link to="/contact" className={linkClass}>
            Contact
          </Link>
        </header>

        <main>
          <h1 className="pb-14 pt-10 text-4xl font-medium leading-[1.1] md:pb-20 md:pt-16 md:text-6xl">Photography</h1>
          {photoSeries.map((s, i) => (
            <Series key={s.slug} series={s} first={i === 0} />
          ))}
        </main>

        <footer className="flex flex-wrap items-center justify-between gap-x-6 border-t border-border py-5">
          <p className="text-sm text-muted-foreground">Son Nguyen. Shot on iPhone.</p>
          <Link to="/" className={linkClass}>
            Back to the main site
          </Link>
        </footer>
      </div>
    </div>
  );
}
