// components/PopularPlaces.tsx
'use client';

import { useState, useRef, useEffect } from 'react';
import { Icon } from '@iconify/react';

const categories = ['All', 'Malls', 'Hotels', 'Schools', 'Hospitals'];
const popularPlaces = [
  { name: 'Westgate Mall', type: 'Mall', icon: 'mdi:shopping' },
  { name: 'Sarit Centre', type: 'Mall', icon: 'mdi:store' },
  { name: 'Radisson Blu', type: 'Hotel', icon: 'mdi:hotel' },
  { name: 'Nairobi Hospital', type: 'Hospital', icon: 'mdi:hospital' },
  { name: 'University of Nairobi', type: 'School', icon: 'mdi:school' },
  { name: 'The Hub', type: 'Mall', icon: 'mdi:shopping' },
  { name: 'Junction Mall', type: 'Mall', icon: 'mdi:store' },
  { name: 'Kenyatta Hospital', type: 'Hospital', icon: 'mdi:hospital' },
  { name: 'Yaya Centre', type: 'Mall', icon: 'mdi:shopping' },
  { name: 'Village Market', type: 'Mall', icon: 'mdi:store' },
];

export default function PopularPlaces() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const filteredPlaces = selectedCategory === 'All' 
    ? popularPlaces 
    : popularPlaces.filter(place => place.type === selectedCategory);

  // Calculate the height to show exactly 3 items
  useEffect(() => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const firstItem = container.querySelector('.place-item');
      if (firstItem) {
        const itemHeight = firstItem.clientHeight;
        const gap = 5; // 5px gap as requested
        container.style.height = `${(itemHeight + gap) * 5}px`;
      }
    }
  }, [filteredPlaces]);

  return (
    <div className="mt-8">
      <h2 className="text-[#59302C] text-md font-bold mb-2">Popular Places</h2>
      
      {/* Category Filter */}
      <div className="flex gap-[10px] mb-4 overflow-x-auto pb-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 text-[13px] rounded-full whitespace-nowrap transition-colors ${
              selectedCategory === category
                ? 'bg-[#BF4209] text-white'
                : 'bg-[#FCE8CF] text-[#59302C] hover:bg-[#BF4209] hover:text-white'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Scrollable Places Container */}
      <div 
        ref={scrollContainerRef}
        className="overflow-y-auto scrollbar-thin scrollbar-thumb-[#BF4209] scrollbar-track-[#FCE8CF] rounded-lg"
      >
        <div className="flex flex-col gap-[5px] pr-2">
          {filteredPlaces.map((place) => (
            <div
              key={place.name}
              className="place-item bg-white rounded-lg p-3 flex items-center justify-between hover:shadow-md transition-shadow"
            >
              {/* Left Icon */}
              <div className="w-8 h-8 rounded-full bg-[#FCE8CF] flex items-center justify-center">
                <Icon icon={place.icon} className="text-[#BF4209] text-lg" />
              </div>
              
              {/* Place Info */}
              <div className="flex-1 mx-3">
                <div className="text-[#59302C] font-medium text-sm">{place.name}</div>
                <div className="text-[#CC703D] text-xs">{place.type}</div>
              </div>
              
              {/* Right Icon */}
              <Icon icon="mdi:chevron-right" className="text-[#BF4209] text-lg" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}