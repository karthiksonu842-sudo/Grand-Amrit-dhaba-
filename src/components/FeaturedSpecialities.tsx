import React from 'react';
import { MenuItem, MenuCategory } from '../types';
import { ArrowRight, Sparkles } from 'lucide-react';

interface FeaturedSpecialitiesProps {
  specialities: MenuItem[];
  onSelectCategory: (category: MenuCategory) => void;
}

export const FeaturedSpecialities: React.FC<FeaturedSpecialitiesProps> = ({
  specialities,
  onSelectCategory,
}) => {
  return (
    <section id="specialities" className="py-20 bg-[#F4EFE6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title & Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B83A24]/10 text-[#B83A24] text-xs font-semibold uppercase tracking-widest mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Dhaba Specialities</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2B2A29]">
              Our Signature Delicacies
            </h2>
            <p className="text-[#6B655F] text-sm sm:text-base mt-1 max-w-xl">
              Hand-picked guest favourites prepared with fresh paneer, pure desi ghee, and authentic secret spice blends.
            </p>
          </div>

          <a
            href="#menu"
            className="inline-flex items-center gap-2 font-semibold text-sm text-[#B83A24] hover:text-[#9E2A2B] transition-colors group"
          >
            <span>Explore Complete Menu</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        {/* Featured Specialities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {specialities.map((item) => {
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl overflow-hidden border border-[#E8DFC8] shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col group hover:-translate-y-1"
              >
                {/* Image Container */}
                <div className="relative h-48 overflow-hidden bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Category Pill Tag */}
                  <button
                    onClick={() => onSelectCategory(item.category)}
                    className="absolute top-3 left-3 bg-[#2B2A29]/80 backdrop-blur-xs text-white text-[11px] font-medium px-2.5 py-1 rounded-md hover:bg-[#B83A24] transition-colors"
                  >
                    {item.category}
                  </button>

                  {/* Bestseller Badge */}
                  {item.isBestseller && (
                    <span className="absolute top-3 right-3 bg-amber-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider shadow-xs">
                      Bestseller
                    </span>
                  )}
                </div>

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    {/* Header Row: Title + Green Veg Indicator */}
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif font-bold text-lg text-[#2B2A29] leading-snug group-hover:text-[#B83A24] transition-colors">
                        {item.name}
                      </h3>
                      
                      {/* Green Veg Indicator Symbol (FSSAI standard) */}
                      <span
                        className="shrink-0 w-4 h-4 border border-emerald-600 p-0.5 inline-flex items-center justify-center bg-white rounded-xs shadow-2xs mt-0.5"
                        title="100% Pure Vegetarian"
                      >
                        <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                      </span>
                    </div>

                    <p className="text-xs text-[#6B655F] line-clamp-2 mt-1.5 leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>

                  {/* Footer Row: Price Tag */}
                  <div className="pt-3 border-t border-[#F2EBE1] flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-[#8C847C] font-semibold block">
                        Estimated Price
                      </span>
                      <span className="text-sm font-bold text-[#B83A24]">
                        {item.pricePlaceholder}
                      </span>
                    </div>

                    <span className="px-2.5 py-1 text-[11px] font-medium bg-[#FAF0E6] text-[#B83A24] rounded-md border border-[#E8DFC8]">
                      Pure Veg
                    </span>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
