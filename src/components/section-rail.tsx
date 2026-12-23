"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const sections = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

// Replaces the browser scrollbar: one short bar per section on the right edge. The bar of the
// section on screen turns dark and grows. The rail stays hidden on the hero and fades in once
// the About section reaches the middle of the screen.
export function SectionRail() {
  const [active, setActive] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const about = document.getElementById("about");

    const onScroll = () => {
      if (about) setVisible(about.getBoundingClientRect().top < window.innerHeight * 0.55);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    // Same trigger line as the top nav: whichever section crosses the middle of the screen.
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <nav
      aria-label="Page sections"
      className={cn(
        "fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 transition-all duration-500 sm:block lg:right-5",
        visible ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-4 opacity-0",
      )}
    >
      <ul className="glass relative flex flex-col items-end gap-2.5 rounded-full px-2.5 py-3.5">
        {sections.map(({ id, label }) => {
          const on = active === id;
          return (
            <li key={id} className="group relative">
              <a
                href={`#${id}`}
                aria-label={label}
                aria-current={on ? "true" : undefined}
                tabIndex={visible ? 0 : -1}
                className="flex h-3 items-center justify-end py-1.5 outline-none"
              >
                <span
                  className={cn(
                    "block h-[3px] rounded-full transition-all duration-300 group-focus-within:bg-ink",
                    on ? "w-6 bg-ink" : "w-3 bg-ink/25 group-hover:w-4 group-hover:bg-ink/60",
                  )}
                />
              </a>
              <span
                aria-hidden
                className="pointer-events-none absolute right-full top-1/2 mr-3 -translate-y-1/2 whitespace-nowrap rounded-full px-2.5 py-1 text-xs text-ink opacity-0 transition-opacity group-hover:opacity-100 glass glass-thick"
              >
                {label}
              </span>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
