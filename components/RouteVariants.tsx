// components/RouteVariants.tsx
"use client";

import { useRouter } from "next/navigation";
import { Icon } from "@iconify/react";

interface Variant {
  id: string;
  numbers: string[];
  operator: string;
  travelTime: number;
  peakHours: string;
  fare: number;
}

interface RouteVariantsProps {
  variants: Variant[];
  slug: string;
}

export default function RouteVariants({ variants, slug }: RouteVariantsProps) {
  const router = useRouter();

  const handleVariantClick = (variantId: string) => {
    router.push(`/routes/${slug}/variant/${variantId}`);
  };

  return (
    <div className="space-y-3 p-4">
      {variants.map((variant) => (
        <div
          key={variant.id}
          className="w-full bg-white rounded-sm p-3 border border-[#F9DFBE] shadow-sm cursor-pointer"
          onClick={() => handleVariantClick(variant.id)}
        >
          {/* Matatu Number */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Icon icon="mdi:bus" className="text-[#BF4209] text-xl" />
              <span className="text-[#59302C] font-bold text-lg">
                {variant.numbers.join("/")}
              </span>
            </div>
            <span className="text-[#BF4209] font-bold">KSh {variant.fare}</span>
          </div>

          {/* Three Information Lines */}
          <div className="space-y-2">
            {/* Operator */}
            <div className="flex items-center gap-2">
              <Icon icon="carbon:kubernetes-operator" className="text-[#CC703D] text-[16px]" />
              <span className="text-[#59302C] text-[16px]">{variant.operator}</span>
            </div>

            {/* Travel Time */}
            <div className="flex items-center gap-2">
              <Icon icon="mdi:clock-outline" className="text-[#CC703D] text-[16px]" />
              <span className="text-[#59302C] text-[16px]">{variant.travelTime} min</span>
              <Icon icon="material-symbols:mode-of-travel" className="text-[#CC703D] text-[16px]" />
              <span className="text-[#59302C] text-[16px]"> travel time</span>
            </div>

            {/* Peak Hours */}
            <div className="flex items-center gap-2">
              <Icon icon="mdi:clock-alert" className="text-[#CC703D] text-[16px]" />
              <span className="text-[#59302C] text-[16px]">Peak: {variant.peakHours}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}