import type { Accent } from "@/content/site";

export const accentBg: Record<Accent, string> = {
  green: "bg-green text-ink",
  pink: "bg-pink text-ink",
  orange: "bg-orange text-ink",
  yellow: "bg-yellow text-ink",
  blue: "bg-blue text-paper",
};

export const accentText: Record<Accent, string> = {
  green: "text-green",
  pink: "text-pink",
  orange: "text-orange",
  yellow: "text-yellow",
  blue: "text-blue",
};

export const accentBorder: Record<Accent, string> = {
  green: "border-green",
  pink: "border-pink",
  orange: "border-orange",
  yellow: "border-yellow",
  blue: "border-blue",
};

export const accentHex: Record<Accent, string> = {
  green: "#70FF00",
  pink: "#F00BFC",
  orange: "#EE4714",
  yellow: "#F7EB00",
  blue: "#3B4BFF",
};
