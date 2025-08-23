// components/DestinationSearchPage.tsx
"use client";

import { useState, useRef, useEffect } from "react";
import { Icon } from "@iconify/react";

interface DestinationSearchPageProps {
  onClose: () => void;
  onSelect: (item: string) => void;
  initialQuery: string;
  items: string[];
  title: string;
}

export default function DestinationSearchPop({
  onClose,
  onSelect,
  initialQuery,
  items,
  title,
}: DestinationSearchPageProps) {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Filter items based on search query
  const filteredItems = items.filter((item) =>
    item.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Calculate the height to show exactly 3 items
  useEffect(() => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const firstItem = container.querySelector('.place-item');
      if (firstItem) {
        const itemHeight = firstItem.clientHeight;
        const gap = 5; // 5px gap as requested
        container.style.height = `${(itemHeight + gap) * 7}px`;
      }
    }
  }, [filteredItems]);

  const handleItemSelect = (item: string) => {
    onSelect(item);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#FCE8CF] flex flex-col font-[dos]">
      {/* Section 1: Upper part (20vh) */}
      <div className="h-[15vh] bg-[#CC703D] flex flex-col justify-top">
        <div className="flex items-center pt-3 justify-between px-6">
          {/* Back button on left */}
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white flex items-center justify-center"
          >
            <Icon icon="mingcute:left-line" className="text-[#BF4209] text-xl" />
          </button>

          {/* Title in center */}
          <h1 className="text-white text-[14px] font-bold">{title}</h1>

          
          
        </div>
      </div>

      {/* Section 2: Lower part (remaining space) */}
      <div className="flex-1 bg-[#FCE8CF] relative">
        {/* Search section - positioned between both sections */}
        <div className="absolute top-0 left-1/2 transform -translate-y-1/2 -translate-x-1/2 w-[90%] z-10">
          <div className="bg-[#F9DFBE] p-5 rounded-xl shadow-lg">
            <div className="relative">
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                <Icon icon="mdi:magnify" className="text-[#CC703D] text-xl" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search destinations..."
                className="w-full p-4 pl-12 rounded-xl bg-white border-2 border-[#BF4209] focus:outline-none focus:ring-2 focus:ring-[#BF4209] text-[#59302C]"
                autoFocus
              />
            </div>
          </div>
        </div>

        {/* Results section - in the second section below search */}
        <div className="pt-14 h-full flex justify-center">
          <div className="w-[90%] h-full">
            <div 
              ref={scrollContainerRef}
              className="overflow-y-auto scrollbar-thin scrollbar-thumb-[#BF4209] scrollbar-track-[#FCE8CF] rounded-lg"
            >
              <div className="flex flex-col gap-[5px] pr-2">
                {filteredItems.map((item) => (
                  <div
                    key={item}
                    onClick={() => handleItemSelect(item)}
                    className="place-item bg-white rounded-lg p-3 flex items-center justify-between hover:shadow-md transition-shadow cursor-pointer"
                  >
                    {/* Left Icon */}
                    <div className="w-8 h-8 rounded-full bg-[#FCE8CF] flex items-center justify-center">
                      <Icon icon="mdi:bus" className="text-[#BF4209] text-lg" />
                    </div>
                    
                    {/* Item Info */}
                    <div className="flex-1 mx-3">
                      <div className="text-[#59302C] font-medium text-[18px]">{item}</div>
                    </div>
                    
                    {/* Right Icon */}
                    <Icon icon="mdi:chevron-right" className="text-[#BF4209] text-lg" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}