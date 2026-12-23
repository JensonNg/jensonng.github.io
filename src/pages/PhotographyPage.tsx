import { useEffect, useState, type ReactNode } from "react";
import { Camera } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import { SOCIAL_LINKS } from "../components/Header";
import { RichText } from "../components/RichText";
import { SidewaysTrack } from "../components/SidewaysTrack";
import { hasPhotography, isDraftSeries, photoSeries, type Photo, type PhotoSeries, type PhotoShape } from "../data/photography";

const SHAPE_RATIO: Record<PhotoShape, number> = { portrait: 3 / 4, square: 1, landscape: 4 / 3 };

const linkClass = "inline-flex min-h-11 items-center text-xs uppercase tracking-[0.08em] text-white transition-colors hover:text-primary";

/** Drafts in `npm run dev` only: what still has to be shot. */
function EmptyFrame({ photo }: { photo: Photo }) {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-3 border border-dashed border-border p-6 text-center">
      <Camera aria-hidden="true" className="size-5 text-muted-foreground" />
      <p className="m-0 max-w-[28ch] text-sm leading-relaxed text-muted-foreground">{photo.alt}</p>
    </div>
  );
}

/**
 * The photography pages stand apart from the rest of the site: always black,
 * with the photos edge to edge and the name laid over them. Gold is the only colour.
 */
function Shell({ children }: { children: ReactNode }) {
  // Black behind the page too, for when the browser scrolls past its edges.
  useEffect(() => {
    document.body.style.backgroundColor = "#000";
    return () => {
      document.body.style.backgroundColor = "";
    };
  }, []);

  return (
    <div className="dark min-h-screen bg-black text-foreground">
      <header className="photo-bar fixed inset-x-0 top-0 z-20 border-t-4 border-primary">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center px-4 md:px-8">
          <Link to="/" className={`${linkClass} justify-self-start`}>
            Home
          </Link>
          <Link
            to="/photography"
            aria-label="Son Nguyen, all photo series"
            className="photo-type inline-flex min-h-14 items-center whitespace-nowrap text-2xl font-semibold uppercase leading-none tracking-[0.02em] text-primary md:text-5xl"
          >
            Son Nguyen
          </Link>
          <Link to="/contact" className={`${linkClass} justify-self-end`}>
            Contact
          </Link>
        </div>
      </header>
      <main>{children}</main>
      <footer className="relative flex flex-col items-center gap-2 border-t border-border bg-black px-4 py-8">
        <ul className="m-0 flex list-none gap-3 p-0">
          {SOCIAL_LINKS.map(({ href, label, Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                aria-label={label}
                className="inline-flex size-11 items-center justify-center rounded-full border border-border text-white transition-colors hover:border-primary hover:text-primary"
              >
                <Icon aria-hidden="true" className="size-5" />
              </a>
            </li>
          ))}
        </ul>
        <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} Son Nguyen</p>
      </footer>
    </div>
  );
}

function Cover({ series, eager }: { series: PhotoSeries; eager: boolean }) {
  // Hovering a cover leafs through the series. The other photos load on first hover.
  const [active, setActive] = useState(false);
  const [index, setIndex] = useState(0);
  const photos = series.photos.filter((p) => p.src);

  useEffect(() => {
    if (!active || photos.length < 2) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % photos.length), 900);
    return () => window.clearInterval(timer);
  }, [active, photos.length]);

  const start = () => {
    if (window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) setActive(true);
  };
  const stop = () => {
    setActive(false);
    setIndex(0);
  };

  return (
    <li className="photo-cover">
      <Link
        to={`/photography/${series.slug}`}
        onMouseEnter={start}
        onMouseLeave={stop}
        className="relative block size-full overflow-hidden rounded-[3px] bg-card focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-primary"
      >
        {photos.length === 0 && <EmptyFrame photo={series.photos[0]} />}
        {photos.map((photo, i) =>
          i === 0 || active ? (
            <img
              key={photo.src}
              src={photo.src}
              alt=""
              loading={eager ? "eager" : "lazy"}
              className={`absolute inset-0 size-full object-cover transition-opacity duration-300 ${i === 0 || i === index ? "opacity-100" : "opacity-0"}`}
            />
          ) : null,
        )}
        <span className="photo-caption absolute inset-x-0 bottom-0 px-4 pb-6 pt-24 text-center">
          <span className="photo-type text-lg uppercase tracking-[0.06em] text-white">{series.title}</span>
          {isDraftSeries(series) && <span className="ml-2 text-sm text-destructive">Draft</span>}
        </span>
      </Link>
    </li>
  );
}

/** /photography: one full-height cover per series. */
export function PhotographyPage() {
  if (!hasPhotography) return <Navigate to="/projects" replace />;
  return (
    <Shell>
      <h1 className="sr-only">Photography by Son Nguyen, shot on iPhone</h1>
      <SidewaysTrack>
        {photoSeries.map((s, i) => (
          <Cover key={s.slug} series={s} eager={i < 2} />
        ))}
      </SidewaysTrack>
    </Shell>
  );
}

/** /photography/:slug: the title, every photo uncropped, then the next series. */
export function PhotoSeriesPage() {
  const { slug } = useParams();
  const at = photoSeries.findIndex((s) => s.slug === slug);
  if (at < 0) return <Navigate to={hasPhotography ? "/photography" : "/projects"} replace />;
  const series = photoSeries[at];
  const next = photoSeries[(at + 1) % photoSeries.length];

  return (
    <Shell>
      {/* The key restarts the row at the beginning when moving to the next series. */}
      <SidewaysTrack key={series.slug}>
        <li className="photo-text">
          <h1 className="photo-type text-4xl font-semibold uppercase leading-[1.05] tracking-[0.02em] text-white">{series.title}</h1>
          <p className="pt-3 text-sm text-primary">
            <RichText text={series.meta} />
          </p>
          <p className="pt-6 text-base leading-relaxed text-white/85">
            <RichText text={series.statement} />
          </p>
          {series.credits && <p className="pt-4 text-sm leading-6 text-muted-foreground">{series.credits}</p>}
          <p className="pt-4 text-sm text-muted-foreground">Shot on iPhone</p>
          {series.link && (
            <Link to={series.link.to} className="inline-flex min-h-11 items-center pt-2 text-sm text-primary underline underline-offset-4">
              {series.link.label}
            </Link>
          )}
        </li>
        {series.photos.map((photo, i) => (
          <li key={photo.alt} className="photo-frame" style={{ aspectRatio: photo.ratio ?? SHAPE_RATIO[photo.shape] }}>
            {photo.src ? (
              <img
                src={photo.src}
                alt={photo.alt}
                loading={i < 2 ? "eager" : "lazy"}
                className="size-full rounded-[3px] bg-card object-cover"
              />
            ) : (
              <EmptyFrame photo={photo} />
            )}
          </li>
        ))}
        {next !== series && (
          <li className="photo-text">
            <Link to={`/photography/${next.slug}`} className="group block py-4">
              <span className="block text-xs uppercase tracking-[0.08em] text-muted-foreground">Next</span>
              <span className="photo-type block pt-2 text-4xl font-semibold uppercase leading-[1.05] text-white transition-colors group-hover:text-primary">
                {next.title}
              </span>
            </Link>
          </li>
        )}
      </SidewaysTrack>
    </Shell>
  );
}
