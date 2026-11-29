import type { ReactNode } from "react";

export default function Marquee({ children, speed = 30, reverse = false, className = "" }: { children: ReactNode; speed?: number; reverse?: boolean; className?: string }) {
  return (
    <div className={`flex overflow-hidden select-none ${className}`} aria-hidden="true">
      <div
        className="flex shrink-0 whitespace-nowrap"
        style={{ animation: `marquee ${speed}s linear infinite`, animationDirection: reverse ? "reverse" : "normal" }}
      >
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0">{children}</div>
      </div>
    </div>
  );
}
