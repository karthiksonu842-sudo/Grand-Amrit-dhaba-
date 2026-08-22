import React from 'react';
import { Heart, Utensils, Sparkles, Coffee } from 'lucide-react';

export const Introduction: React.FC = () => {
  return (
    <section className="py-16 bg-[#FAF7F2] border-b border-[#E8DFC8]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        
        {/* Ornamental Top Header Divider */}
        <div className="flex items-center justify-center gap-3">
          <span className="w-12 h-px bg-[#D4A373]"></span>
          <span className="text-xs font-semibold tracking-widest text-[#B83A24] uppercase">
            Welcome to Grand Amrit Dhaba
          </span>
          <span className="w-12 h-px bg-[#D4A373]"></span>
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2B2A29] leading-tight">
          A Culinary Tradition of Pure Vegetarian Excellence
        </h2>

        <p className="text-base sm:text-lg text-[#524C46] leading-relaxed max-w-3xl mx-auto font-normal">
          Situated at the heart of Muthangi, Patancheru on the Hyderabad highway corridor, <strong className="text-[#B83A24] font-semibold">Grand Amrit Dhaba</strong> brings you the timeless, comforting taste of authentic Indian cooking. Built on a foundation of pure vegetarian devotion, fresh ingredients, hand-ground spices, and genuine Indian hospitality, we offer a welcoming retreat for families, highway travelers, local residents, and food enthusiasts alike.
        </p>

        {/* 4 Feature Highlights Pills */}
        <div className="pt-6 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          <div className="p-4 rounded-xl bg-white border border-[#E8DFC8] shadow-xs flex flex-col items-center text-center space-y-2">
            <div className="p-2.5 rounded-full bg-[#FAF0E6] text-[#B83A24]">
              <Utensils className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-sm text-[#2B2A29]">Rich Variety</h3>
            <p className="text-xs text-[#6B655F]">North & South Indian, Indo-Chinese & Snacks</p>
          </div>

          <div className="p-4 rounded-xl bg-white border border-[#E8DFC8] shadow-xs flex flex-col items-center text-center space-y-2">
            <div className="p-2.5 rounded-full bg-emerald-50 text-emerald-700">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-sm text-[#2B2A29]">100% Pure Veg</h3>
            <p className="text-xs text-[#6B655F]">Strictly vegetarian kitchen & pure ingredients</p>
          </div>

          <div className="p-4 rounded-xl bg-white border border-[#E8DFC8] shadow-xs flex flex-col items-center text-center space-y-2">
            <div className="p-2.5 rounded-full bg-amber-50 text-amber-700">
              <Coffee className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-sm text-[#2B2A29]">All-Day Dining</h3>
            <p className="text-xs text-[#6B655F]">Serving Breakfast, Lunch, Tea & Dinner</p>
          </div>

          <div className="p-4 rounded-xl bg-white border border-[#E8DFC8] shadow-xs flex flex-col items-center text-center space-y-2">
            <div className="p-2.5 rounded-full bg-rose-50 text-rose-700">
              <Heart className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-sm text-[#2B2A29]">Family Comfort</h3>
            <p className="text-xs text-[#6B655F]">Spacious AC seating & attentive service</p>
          </div>
        </div>

      </div>
    </section>
  );
};
