"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import routesData from "@/data/routes.json";

interface Variant {
  id: string;
  numbers: string[];
  name: string;
  boardingStage: string;
  path: string;
  operator: string;
  fare: number;
  travelTime: number;
  peakHours: string;
  alternatives: string[];
  features: string[];
}

interface Route {
  origin: string;
  destination: string;
  slug: string;
  variants: Variant[];
}

export default function VariantPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const id = params.id as string;
  const [variant, setVariant] = useState<Variant | null>(null);
  const [route, setRoute] = useState<Route | null>(null);

  useEffect(() => {
    const foundRoute = routesData.routes.find((r: Route) => r.slug === slug);
    if (foundRoute) {
      setRoute(foundRoute);
      const foundVariant = foundRoute.variants.find((v: Variant) => v.id === id);
      setVariant(foundVariant || null);
    }
  }, [slug, id]);

  if (!variant || !route) {
    return (
      <div className="min-h-screen bg-[#FCE8CF] flex items-center justify-center">
        <p className="text-[#59302C] text-base">Loading route information...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FCE8CF] flex flex-col font-[dos]">
      {/* Header */}
      <div className="h-[18vh] bg-[#CC703D] flex flex-col pt-[4vh]">
        <div className="flex items-center justify-between px-4">
          <button
            onClick={() => router.back()}
            className="w-10 h-10 rounded-full bg-white flex items-center justify-center"
          >
            <Icon icon="mingcute:left-line" className="text-[#59302C] text-lg" />
          </button>
          <h1 className="text-white text-base font-bold">Route Details</h1>
        </div>

        <div className="flex flex-row items-center mt-4 px-4">
          <span className="text-white text-lg font-bold">{route?.origin}</span>
          <Icon icon="hugeicons:pin-location-03" className="text-white text-xl mx-2" />
          <div className="flex-1 border-t border-dotted border-white"></div>
          <Icon icon="mynaui:location-selected" className="text-white text-xl mx-2" />
          <span className="text-white text-lg font-bold">{route?.destination}</span>
        </div>
      </div>

      {/* Scrollable Variant Details */}
      <div className="flex-1 overflow-y-auto pb-20">
        <div className="bg-[#FCE8CF] p-4">
          <div className="bg-white rounded-lg p-4 shadow-lg relative min-h-[70vh]">
            {/* Decorative border */}
            <div className="absolute left-2 top-4 bottom-4 flex flex-col items-center">
              <div className="w-[2px] flex-1 bg-[#BF4209]"></div>
              <Icon icon="line-md:compass-loop" className="text-[#BF4209] text-xl my-2" />
              <div className="w-[2px] flex-1 border-l-2 border-dotted border-[#BF4209]"></div>
              <Icon icon="fluent:my-location-12-filled" className="text-[#BF4209] text-xl my-2" />
              <div className="w-[2px] flex-1 bg-[#BF4209]"></div>
            </div>

            {/* Sections */}
            <div className="ml-8 space-y-8 text-[#59302C]">
              {/* Overview */}
              <div className="border-b border-dotted border-[#59302C] pb-6">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2">
                    <Icon icon="mdi:bus" className="text-[#CC703D] text-2xl" />
                    <h3 className="font-semibold text-lg">Overview</h3>
                  </div>
                  <span className="italic text-xs text-[#9C6B5C]">General Info</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="flex items-start gap-2 p-2">
                    <Icon icon="carbon:kubernetes-operator" className="text-[#CC703D] text-xl mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs font-medium text-[#9C6B5C]">OPERATOR</p>
                      <p className="text-sm">{variant?.operator}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 p-2">
                    <Icon icon="mdi:numeric" className="text-[#CC703D] text-xl mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs font-medium text-[#9C6B5C]">ROUTE NUMBERS</p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {variant?.numbers.map((number, index) => (
                          <span key={index} className="bg-[#FCE8CF] px-2 py-0.5 rounded text-xs">
                            {number}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 p-2">
                    <Icon icon="mdi:bus-stop" className="text-[#CC703D] text-xl mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs font-medium text-[#9C6B5C]">ROUTE NAME</p>
                      <p className="text-sm">{variant?.name}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Journey (Larger Section) */}
              <div className="border-b border-dotted border-[#59302C] pb-6">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2">
                    <Icon icon="ic:round-route" className="text-[#CC703D] text-2xl" />
                    <h3 className="font-semibold text-lg">Journey Path</h3>
                  </div>
                  <span className="italic text-xs text-[#9C6B5C]">Route Details</span>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3 p-3 bg-[#FCE8CF] rounded-lg">
                    <div className="flex flex-col items-center">
                      <Icon icon="hugeicons:pin-location-03" className="text-[#CC703D] text-xl mb-1" />
                      <div className="w-[2px] h-6 bg-[#BF4209]"></div>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#9C6B5C]">BOARDING STAGE</p>
                      <p className="text-sm">{variant?.boardingStage}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 p-3">
                    <div className="flex flex-col items-center">
                      <Icon icon="mdi:road" className="text-[#CC703D] text-xl mb-1" />
                      <div className="w-[2px] h-6 border-l border-dotted border-[#BF4209]"></div>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#9C6B5C]">ROUTE PATH</p>
                      <p className="text-sm">{variant?.path}</p>
                    </div>
                  </div>
                  
                  {variant?.alternatives.length > 0 && (
                    <div className="flex items-start gap-3 p-3 bg-[#FCE8CF] rounded-lg">
                      <Icon icon="mdi:transit-connection-variant" className="text-[#CC703D] text-xl mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs font-medium text-[#9C6B5C]">ALTERNATIVE ROUTES</p>
                        <p className="text-sm">{variant?.alternatives.join(", ")}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Trip Info */}
              <div className="border-b border-dotted border-[#59302C] pb-6">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2">
                    <Icon icon="mdi:information-outline" className="text-[#CC703D] text-2xl" />
                    <h3 className="font-semibold text-lg">Trip Information</h3>
                  </div>
                  <span className="italic text-xs text-[#9C6B5C]">Timing & Fare</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="flex items-center gap-2 p-2">
                    <Icon icon="mdi:cash" className="text-[#CC703D] text-xl flex-shrink-0" />
                    <div>
                      <p className="text-xs font-medium text-[#9C6B5C]">FARE</p>
                      <p className="text-sm">KSh {variant?.fare}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-2">
                    <Icon icon="mdi:clock-outline" className="text-[#CC703D] text-xl flex-shrink-0" />
                    <div>
                      <p className="text-xs font-medium text-[#9C6B5C]">TRAVEL TIME</p>
                      <p className="text-sm">{variant?.travelTime} minutes</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-2 md:col-span-2">
                    <Icon icon="mdi:clock-alert" className="text-[#CC703D] text-xl flex-shrink-0" />
                    <div>
                      <p className="text-xs font-medium text-[#9C6B5C]">PEAK HOURS</p>
                      <p className="text-sm">{variant?.peakHours}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2">
                    <Icon icon="mdi:star" className="text-[#CC703D] text-2xl" />
                    <h3 className="font-semibold text-lg">Features & Amenities</h3>
                  </div>
                  <span className="italic text-xs text-[#9C6B5C]">Extras</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {variant?.features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-1 bg-[#FCE8CF] px-3 py-1.5 rounded-full"
                    >
                      <Icon icon="mdi:check-circle" className="text-[#CC703D] text-sm" />
                      <span className="text-xs">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}