"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Coffee,
  Cross,
  School as SchoolIcon,
  Trees,
  type LucideIcon,
} from "lucide-react";
import { Appear, Shutter } from "@/components/ui/motion";
import { Eyebrow, Heading } from "@/components/ui/primitives";
import type { ProjectDetail } from "@/lib/projects";
import { cn, fluid } from "@/lib/utils";

interface AroundTheHomeProps {
  project: ProjectDetail;
}

type CategoryTab = {
  id: string | number;
  name: string;
  distance?: string | null;
  image?: string;
  fallbackIcon: LucideIcon;
};

const DEFAULT_TABS: CategoryTab[] = [
  { id: "school", name: "School", fallbackIcon: SchoolIcon },
  { id: "hospital", name: "Hospital", fallbackIcon: Cross },
  { id: "playground", name: "Playground", fallbackIcon: Trees },
  { id: "restaurant", name: "Restaurant", fallbackIcon: Coffee },
];

export function AroundTheHome({ project }: AroundTheHomeProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  const hasNearbyLocations =
    Array.isArray(project.nearby_locations) && project.nearby_locations.length > 0;
  const hasAmenities =
    Array.isArray(project.amenities) && project.amenities.length > 0;

  const tabs: CategoryTab[] = hasNearbyLocations
    ? project.nearby_locations.map((loc, idx) => ({
        id: `${loc.name}-${idx}`,
        name: loc.name,
        distance: loc.distance,
        image: loc.image || loc.img,
        fallbackIcon: DEFAULT_TABS[idx % DEFAULT_TABS.length].fallbackIcon,
      }))
    : hasAmenities
      ? project.amenities.map((a, idx) => ({
          id: a.id || idx,
          name: a.name,
          image: a.image || a.img,
          fallbackIcon: DEFAULT_TABS[idx % DEFAULT_TABS.length].fallbackIcon,
        }))
      : [];

  const activeTab = tabs[activeIdx];
  const mapSrc =
    (hasNearbyLocations && activeTab?.image) ||
    project.map_image ||
    "";

  if (!mapSrc && tabs.length === 0) {
    return null;
  }

  return (
    <section
      aria-label="Nearby Locations"
      className="bg-white py-[clamp(56px,6.25vw,100px)]"
    >
      <div className="shell flex flex-col gap-10">
        {/* Figma Section Header (1440 × 169) */}
        <div className="flex max-w-[714px] flex-col gap-4">
          <Eyebrow>nearby locations</Eyebrow>
          <Heading size={64} min={36} leading={1.1} mask>
            See what’s around the Home
          </Heading>
        </div>

        {/* Map & Category Tabs Block (1440 × 777) */}
        <div className="flex flex-col gap-6">
          {mapSrc && (
            <Shutter className="relative aspect-[1440/641] w-full bg-warm">
              <Image
                src={mapSrc}
                alt={`${project.name} Location Map`}
                fill
                sizes="(max-width: 1440px) 100vw, 1440px"
                className="object-cover object-center"
              />
            </Shutter>
          )}

          {/* Figma Category Tabs (354 × 112 each, 8px gap, #E6E6E6 border, active #054B3C) */}
          {tabs.length > 0 && (
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
            {tabs.map((tab, idx) => {
              const active = idx === activeIdx;
              const FallbackIcon = tab.fallbackIcon;
              return (
                <Appear key={tab.id} preset="lift" delay={0.1 + idx * 0.06}>
                  <button
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-pressed={active}
                    className={cn(
                      "flex min-h-[96px] w-full flex-col items-start justify-center gap-2 border p-3 text-left transition-colors duration-300 sm:p-5 lg:h-[112px] lg:flex-row lg:items-center lg:gap-4 lg:px-8 lg:py-0",
                      active
                        ? "border-green bg-green text-white"
                        : "border-[#E6E6E6] bg-white text-ink hover:border-green/50 hover:bg-warm",
                    )}
                  >
                    {tab.image ? (
                      <span className="relative size-9 shrink-0 sm:size-12">
                        <Image
                          src={tab.image}
                          alt=""
                          fill
                          sizes="48px"
                          className={cn(
                            "object-contain",
                            active && "brightness-0 invert",
                          )}
                        />
                      </span>
                    ) : (
                      <span
                        className={cn(
                          "grid size-9 shrink-0 place-items-center sm:size-12",
                          active ? "text-white" : "text-green",
                        )}
                      >
                        <FallbackIcon className="size-6 sm:size-8" strokeWidth={1.5} />
                      </span>
                    )}

                    <span className="flex min-w-0 flex-col">
                      <span
                        className={cn(
                          "trim min-w-0 break-words font-display font-medium capitalize",
                          active ? "text-white" : "text-ink",
                        )}
                        style={{ fontSize: fluid(24, 16), lineHeight: 1.3 }}
                      >
                        {tab.name}
                      </span>
                      {tab.distance && (
                        <span
                          className={cn(
                            "mt-0.5 text-[12px] font-medium sm:text-[13px]",
                            active ? "text-white/80" : "text-ink/60",
                          )}
                        >
                          {tab.distance}
                        </span>
                      )}
                    </span>
                  </button>
                </Appear>
              );
            })}
          </div>
          )}
        </div>
      </div>
    </section>
  );
}
