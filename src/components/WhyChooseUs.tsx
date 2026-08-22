import React from 'react';
import { WHY_CHOOSE_US_FEATURES } from '../data/featuresData';
import { Leaf, Utensils, Users, Flame, MapPin, Heart, Sparkles } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Leaf':
        return <Leaf className="w-6 h-6 text-emerald-700" />;
      case 'Utensils':
        return <Utensils className="w-6 h-6 text-[#B83A24]" />;
      case 'Users':
        return <Users className="w-6 h-6 text-amber-700" />;
      case 'Flame':
        return <Flame className="w-6 h-6 text-orange-600" />;
      case 'MapPin':
        return <MapPin className="w-6 h-6 text-blue-700" />;
      case 'Heart':
        return <Heart className="w-6 h-6 text-rose-600" />;
      default:
        return <Sparkles className="w-6 h-6 text-amber-600" />;
    }
  };

  return (
    <section id="why-us" className="py-20 bg-[#FAF7F2] border-t border-b border-[#E8DFC8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Why Dine With Us</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2B2A29]">
            The Grand Amrit Dhaba Experience
          </h2>
          <p className="text-[#6B655F] text-sm sm:text-base">
            Crafted for families, food lovers, and travelers seeking pure vegetarian excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US_FEATURES.map((feature) => (
            <div
              key={feature.id}
              className="bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-2xs hover:shadow-md transition-all duration-300 space-y-4 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-[#FAF0E6] flex items-center justify-center group-hover:scale-110 transition-transform">
                  {getIcon(feature.iconName)}
                </div>

                <h3 className="font-serif font-bold text-xl text-[#2B2A29]">
                  {feature.title}
                </h3>

                <p className="text-sm text-[#524C46] leading-relaxed font-normal">
                  {feature.description}
                </p>
              </div>

              <div className="pt-2">
                <span className="w-8 h-0.5 bg-[#D4A373] block group-hover:w-16 transition-all"></span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
