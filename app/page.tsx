// app/page.tsx
import { Icon } from "@iconify/react";
import SearchPart from "@/components/SearchPart";
import PopularPlaces from "@/components/PopularPlaces";
import TestComponent from "@/components/TestComponent";

export default function HomePage() {
  return (
    <main className="flex flex-col min-h-screen  font-[Inter]">
      {/* Top Section (~38% of viewport height, #BF4209) */}
      <div className="flex flex-col bg-[#CC703D] pt-6 px-5 h-[38vh]">
        {/* Profile Header - Horizontal layout with picture and settings */}
        <div className="flex justify-between items-center mb-[3vh]">
          <div className="flex items-center gap-1">
            {/* Rounded Profile Picture */}
            <div className="w-14 h-14 rounded-full bg-[#FCE8CF] border-2 border-[#59302C] flex items-center justify-center">
              <Icon icon="mdi:user" className="text-[#59302C] text-xl" />
            </div>
            <div className="flex flex-col">
            <span  className="text-white text-[9px] " >Good Morning</span>
            <span className="text-white font-medium text-[18px]">Lawrence Munene</span>
            </div>
          </div>
          {/* Settings Icon */}
          <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center  transition-colors">
            <Icon icon="mdi:cog" className="text-[#59302C] text-xl" />
          </button>
        </div>

        {/* "Navigate Nairobi with Ease" Text */}
        <h1 className="text-white font-bold text-[35px] leading-[37px]">
          Navigate Nairobi <br /> with Ease!
        </h1>
      </div>

      {/* Bottom Section (#FCE8CF) - This will contain the search form and popular places */}
      <div className="flex-1 bg-[#FCE8CF] px-5 pb-20">
        {" "}
        {/* pb-20 gives space for bottom nav */}
        {/* The SearchForm component will be positioned between the two sections */}
        
        <SearchPart/>

        {/* Popular Places Section */}
        <PopularPlaces />
      </div>
    </main>
  );
}
