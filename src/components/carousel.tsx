"use client";

import { Children, useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

// Horizontal, swipeable row of cards (Apple-store style). Native scrolling does the work —
// touch swipe, trackpad and shift+wheel all just scroll — and CSS scroll-snap lands each
// card cleanly. The arrow buttons only call scrollBy, one card at a time.
export function Carousel({ label, children, footer }: { label: string; children: ReactNode; footer?: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = track.current;
    update();
    el?.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el?.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  function step(direction: 1 | -1) {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: "smooth" });
  }

  return (
    <div>
      {/* The scroller is as wide as the screen, so cards slide off the real screen edge
          instead of being cut off at the content edge. --pad (set below) indents the first
          card so it lines up with the section text (max-w-5xl minus its 1.5rem padding). */}
      <div className="relative left-1/2 w-screen -translate-x-1/2">
        <div
          ref={track}
          role="region"
          aria-label={label}
          tabIndex={0}
          style={{ "--pad": "max(1.5rem, calc((100vw - 61rem) / 2))" } as CSSProperties}
          className="-my-10 flex snap-x snap-mandatory scroll-px-(--pad) gap-4 overflow-x-auto px-(--pad) py-10 outline-none [scrollbar-width:none] focus-visible:ring-2 focus-visible:ring-accent/50 [&::-webkit-scrollbar]:hidden"
        >
          {Children.map(children, (child) => (
            <div className="w-[calc((min(100vw,64rem)-3rem)*0.85)] shrink-0 snap-start md:w-[calc((min(100vw,64rem)-3rem)/2-0.5rem)]">
              {child}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <div>{footer}</div>
        <div className="flex gap-2">
          <ArrowButton label="Previous" disabled={atStart} onClick={() => step(-1)}>
            <ChevronLeft className="size-5" />
          </ArrowButton>
          <ArrowButton label="Next" disabled={atEnd} onClick={() => step(1)}>
            <ChevronRight className="size-5" />
          </ArrowButton>
        </div>
      </div>
    </div>
  );
}

function ArrowButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "glass relative grid size-10 place-items-center rounded-full text-ink transition",
        disabled ? "cursor-default opacity-40" : "hover:-translate-y-0.5",
      )}
    >
      {children}
    </button>
  );
}
