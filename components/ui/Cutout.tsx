import Image from "next/image";

function jag(seed: number, n = 28, amp = 3.2) {
  let s = seed;
  const r = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  const pts: string[] = [];
  const edge = (fx: (t: number) => [number, number]) => {
    for (let i = 0; i < n; i++) {
      const [x, y] = fx(i / n);
      pts.push(`${(x + (r() - 0.5) * amp).toFixed(2)}% ${(y + (r() - 0.5) * amp).toFixed(2)}%`);
    }
  };
  edge((t) => [t * 100, 2]);
  edge((t) => [98, t * 100]);
  edge((t) => [100 - t * 100, 98]);
  edge((t) => [2, 100 - t * 100]);
  return `polygon(${pts.join(",")})`;
}

type Props = {
  src: string;
  alt: string;
  color?: string;
  seed?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
  bw?: boolean;
};

/** Black & white photo with a jagged coloured cut-out border, as in the brand guide. */
export default function Cutout({ src, alt, color = "var(--yellow)", seed = 3, className = "", sizes = "(min-width: 1024px) 40vw, 90vw", priority, bw = true }: Props) {
  return (
    <div className={`relative ${className}`} style={{ clipPath: jag(seed, 26, 4), background: color }}>
      <div className="absolute inset-[3.5%] overflow-hidden" style={{ clipPath: jag(seed + 9, 26, 3) }}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={`object-cover transition-transform duration-700 ease-out hover:scale-[1.03] ${bw ? "bw" : ""}`} />
      </div>
    </div>
  );
}
