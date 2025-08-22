// app/routes/[slug]/page.tsx
"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import routesData from "@/data/routes.json";
import RouteVariants from "@/components/RouteVariants";

interface Variant {
  id: string;
  numbers: string[];
  operator: string;
  travelTime: number;
  peakHours: string;
  fare: number;
}

interface Route {
  origin: string;
  destination: string;
  slug: string;
  variants: Variant[];
}

export default function RoutePage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const [route, setRoute] = useState<Route | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const foundRoute = routesData.routes.find((r: Route) => r.slug === slug);
    setRoute(foundRoute || null);
    setLoading(false);
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FCE8CF] flex flex-col">
        {/* Top Section (18vh) */}
        <div className="h-[18vh] bg-[#CC703D] flex flex-col justify-top pt-[4vh] pb-[8vh]">
          <div className="flex items-center justify-between px-6">
            <button
              onClick={() => router.back()}
              className="w-10 h-10 rounded-full bg-white flex items-center justify-center"
            >
              <Icon
                icon="mingcute:left-line"
                className="text-[#59302C] text-xl"
              />
            </button>
            <h1 className="text-white text-[14px] font-bold">Available Routes</h1>
          </div>
        </div>
        <div className="flex-1 flex items-center justify-center">
          <div className="text-[#59302C]">Loading route...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FCE8CF] flex flex-col">
      {/* Top Section (18vh) */}
      <div className="h-[18vh] bg-[#CC703D] flex flex-col justify-top pt-[4vh] pb-[8vh]">
        <div className="flex items-center justify-between px-6">
          <button
            onClick={() => router.back()}
            className="w-10 h-10 rounded-full bg-white flex items-center justify-center"
          >
            <Icon
              icon="mingcute:left-line"
              className="text-[#59302C] text-xl"
            />
          </button>
          <h1 className="text-white text-[14px] font-bold">Available Routes</h1>
        </div>

        {/* Route Icons and Names */}
        <div className="flex flex-row items-center mt-[4vh] px-6">
          <div className="flex flex-row gap-[3px] items-center justify-center">
            <span className="text-white text-[19px] font-bold">{route?.origin}</span>
            <Icon
              icon="hugeicons:pin-location-03"
              className="text-white text-[32px]"
            />
          </div>
          
          <div className="flex-1 mx-2 border border-dotted border-white"></div>
          
          <div className="flex flex-row items-center gap-[3px] justify-center">
            <Icon
              icon="mynaui:location-selected"
              className="text-white text-[32px]"
            />
            <span className="text-white text-[19px] font-bold">
              {route?.destination}
            </span>
          </div>
        </div>
      </div>

      {/* Variants Section */}
      <div className="flex-1 overflow-y-auto">
        {route?.variants && route.variants.length > 0 ? (
          <RouteVariants variants={route.variants} />
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="text-[#59302C]">No variants available for this route</div>
          </div>
        )}
      </div>
    </div>
  );
}