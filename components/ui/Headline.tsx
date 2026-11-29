import type { ElementType, ReactNode } from "react";
import SplitHeadline from "@/components/motion/SplitHeadline";
import Scribble from "@/components/motion/Scribble";

type Props = {
  as?: ElementType;
  children: ReactNode;
  kicker?: string;
  scribble?: string;
  seed?: number;
  className?: string;
  size?: "xl" | "lg" | "md";
  id?: string;
};

const sizes = {
  xl: "text-[clamp(3.5rem,13vw,13rem)]",
  lg: "text-[clamp(2.75rem,8.5vw,8rem)]",
  md: "text-[clamp(2.25rem,5.5vw,5rem)]",
};

export default function Headline({ as = "h2", children, kicker, scribble, seed = 5, className = "", size = "lg", id }: Props) {
  return (
    <div className={`relative ${className}`} id={id}>
      {kicker && <p className="label mb-4 opacity-70">{kicker}</p>}
      <div className="relative">
        {scribble && <Scribble color={scribble} seed={seed} className="absolute -inset-x-4 top-1/2 h-[70%] w-[calc(100%+2rem)] -translate-y-1/2 opacity-90" />}
        <SplitHeadline as={as} className={`display relative ${sizes[size]}`}>
          {children}
        </SplitHeadline>
      </div>
    </div>
  );
}
