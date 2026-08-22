import React from 'react';
import { Phone, MapPin, ShoppingBag } from 'lucide-react';

export const MobileBottomBar: React.FC = () => {
  const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Grand+Amrit+Dhaba+3-92+Muthangi+Patancheru+Hyderabad+Telangana+502300";
  const zomatoUrl = "https://zomato.onelink.me/xqzv/ko3smorp";
  const swiggyUrl = "https://www.swiggy.com/menu/394174?source=sharing";

  return (
    <aside className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-t border-[#E8DFC8] p-2 shadow-2xl">
      <div className="grid grid-cols-4 gap-1.5 max-w-lg mx-auto">
        
        {/* Swiggy Button */}
        <a
          href={swiggyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col sm:flex-row items-center justify-center gap-1 py-2 px-1 rounded-xl bg-[#FC8019] active:bg-[#e66f0d] text-white font-bold text-[11px] sm:text-xs active:scale-95 transition-transform shadow-xs text-center"
          id="btn-mobile-bar-swiggy"
        >
          <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
          <span>Swiggy</span>
        </a>

        {/* Zomato Button */}
        <a
          href={zomatoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col sm:flex-row items-center justify-center gap-1 py-2 px-1 rounded-xl bg-[#E23744] active:bg-[#cb202d] text-white font-bold text-[11px] sm:text-xs active:scale-95 transition-transform shadow-xs text-center"
          id="btn-mobile-bar-zomato"
        >
          <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
          <span>Zomato</span>
        </a>

        {/* Call Button */}
        <a
          href="tel:+919876543210"
          className="flex flex-col sm:flex-row items-center justify-center gap-1 py-2 px-1 rounded-xl bg-[#B83A24] text-white font-semibold text-[11px] sm:text-xs active:scale-95 transition-transform shadow-xs text-center"
          id="btn-mobile-bar-call"
        >
          <Phone className="w-3.5 h-3.5 shrink-0" />
          <span>Call</span>
        </a>

        {/* Directions Button */}
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col sm:flex-row items-center justify-center gap-1 py-2 px-1 rounded-xl bg-[#1E3F20] text-white font-semibold text-[11px] sm:text-xs active:scale-95 transition-transform shadow-xs text-center"
          id="btn-mobile-bar-directions"
        >
          <MapPin className="w-3.5 h-3.5 shrink-0" />
          <span>Maps</span>
        </a>

      </div>
    </aside>
  );
};
