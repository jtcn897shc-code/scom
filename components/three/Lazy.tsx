"use client";

import dynamic from "next/dynamic";

export const LazyField = dynamic(() => import("./HeroField"), { ssr: false });
export const LazyGlobe = dynamic(() => import("./Globe"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse rounded-full bg-blue/10" />,
});
