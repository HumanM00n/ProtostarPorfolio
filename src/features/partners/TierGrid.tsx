"use client";

import { useState } from "react";
import type { Tier } from "@/data/types";
import { Reveal } from "@/components/ui/Reveal";
import { TierCard } from "./TierCard";


export function TierGrid({ tiers }: { tiers: Tier[] }) {
  const featuredIndex = Math.max(0, tiers.findIndex((tier) => tier.featured));
  const [hovered, setHovered] = useState<number | null>(null);
  const active = hovered ?? featuredIndex;

  return (
    <>
      {tiers.map((tier, index) => (
        <Reveal key={tier.id} delay={index * 80} className="flex">
          <div
            className="flex w-full"
            onMouseEnter={() => setHovered(index)}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered(index)}
            onBlur={() => setHovered(null)}
          >
            <TierCard tier={tier} index={index} highlighted={index === active} />
          </div>
        </Reveal>
      ))}
    </>
  );
}
