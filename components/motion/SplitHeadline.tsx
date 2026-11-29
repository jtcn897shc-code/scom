"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";

type Props = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  /** Animate on mount instead of on scroll (for heroes). */
  immediate?: boolean;
  delay?: number;
};

export default function SplitHeadline({ as: Tag = "h2", children, className = "", immediate = false, delay = 0 }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion()) return;
      const split = SplitText.create(ref.current, {
        type: "lines,chars",
        mask: "lines",
        autoSplit: true,
        onSplit(self) {
          return gsap.from(self.chars, {
            yPercent: 110,
            rotate: 6,
            duration: 0.9,
            ease: "expo.out",
            stagger: 0.018,
            delay,
            scrollTrigger: immediate ? undefined : { trigger: ref.current, start: "top 88%", once: true },
          });
        },
      });
      return () => split.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
