// components/BottomNavigation.tsx
'use client';

import { Icon } from '@iconify/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function BottomNavigation() {
  const pathname = usePathname();
  
  const navItems = [
    {
      name: 'Home',
      icon: 'mdi:home',
      href: '/',
    },
    {
      name: 'Search',
      icon: 'mdi:magnify',
      href: '/',
    },
    {
      name: 'Favorites',
      icon: 'mdi:heart',
      href: '/',
    },
    {
      name: 'Profile',
      icon: 'mdi:account',
      href: '/',
    },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#FCE8CF] z-50">
      <div className="flex justify-around items-center py-3">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className="flex flex-col items-center justify-center w-16"
            >
              <Icon 
                icon={item.icon} 
                className={`text-2xl ${isActive ? 'text-[#BF4209]' : 'text-[#59302C]'}`} 
              />
              <span className={`text-[10px] mt-1 ${isActive ? 'text-[#BF4209] font-medium' : 'text-[#59302C]'}`}>
                {item.name}
              </span>
              
              {/* Active indicator */}
              {isActive && (
                <div className="w-1 h-1 bg-[#BF4209] rounded-full mt-1"></div>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}