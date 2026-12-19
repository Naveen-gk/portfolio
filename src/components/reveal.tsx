import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

// Fade-up entrance, done in CSS (see globals.css) so the server HTML is visible without JS.
// `onLoad` plays immediately (hero); otherwise it plays as the element scrolls into view.
export function Reveal({
  children,
  delay = 0,
  onLoad = false,
  className,
}: {
  children: ReactNode;
  delay?: number;
  onLoad?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(onLoad ? "reveal-load" : "reveal-scroll", className)}
      style={onLoad ? ({ "--delay": `${delay}s` } as CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}
