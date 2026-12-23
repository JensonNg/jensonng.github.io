import { useEffect, useRef, type FocusEvent, type ReactNode } from "react";

/**
 * A row of full-height panels that slides sideways while the visitor scrolls
 * down. On phones, and for visitors who ask for less motion, the panels simply
 * stack. The `photo-track` classes in globals.css hold both layouts.
 */
export function SidewaysTrack({ children }: { children: ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const section = outer.current;
    const row = track.current;
    if (!section || !row) return;
    const sideways = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");

    const slide = () => {
      if (!sideways.matches) return;
      const travel = Math.max(0, row.scrollWidth - section.clientWidth);
      const done = Math.min(travel, Math.max(0, -section.getBoundingClientRect().top));
      row.style.transform = `translate3d(${-done}px, 0, 0)`;
    };
    const measure = () => {
      if (sideways.matches) {
        // One pixel of scrolling moves the row one pixel sideways.
        const travel = Math.max(0, row.scrollWidth - section.clientWidth);
        section.style.height = `calc(100vh + ${travel}px)`;
        slide();
      } else {
        section.style.height = "";
        row.style.transform = "";
      }
    };

    const observer = new ResizeObserver(measure);
    observer.observe(row);
    observer.observe(section.ownerDocument.documentElement);
    sideways.addEventListener("change", measure);
    window.addEventListener("scroll", slide, { passive: true });
    measure();
    return () => {
      observer.disconnect();
      sideways.removeEventListener("change", measure);
      window.removeEventListener("scroll", slide);
    };
  }, []);

  // Keyboard users: bring the focused panel into view.
  const reveal = (event: FocusEvent) => {
    const section = outer.current;
    const row = track.current;
    if (!section || !row || !row.style.transform || !event.target.matches(":focus-visible")) return;
    const panel = event.target.getBoundingClientRect();
    if (panel.left >= 0 && panel.right <= section.clientWidth) return;
    const left = panel.left - row.getBoundingClientRect().left;
    window.scrollTo({ top: section.offsetTop + left });
  };

  return (
    <div ref={outer} onFocus={reveal}>
      <div className="photo-track-window">
        <ul ref={track} className="photo-track">
          {children}
        </ul>
      </div>
    </div>
  );
}
