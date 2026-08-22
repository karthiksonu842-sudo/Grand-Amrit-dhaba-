import React from 'react';
import { MapPin, Utensils, Award, Clock, ArrowRight, ShieldCheck, Sparkles, ShoppingBag } from 'lucide-react';
import exteriorImg from '../assets/images/restaurant_exterior_1787413484627.jpg';
import dalMakhaniSingleImg from '../assets/images/dal_makhani_single_1787414579649.jpg';

interface HeroProps {
  onViewMenuClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onViewMenuClick }) => {
  return (
    <section id="home" className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden bg-[#2B2A29]">
      {/* Background Image Overlay with Warm Gradient */}
      <div className="absolute inset-0 z-0 opacity-40">
        <img
          src={exteriorImg}
          alt="Grand Amrit Dhaba Restaurant Exterior"
          className="w-full h-full object-cover object-center transform scale-105 transition-transform duration-10000 hover:scale-100"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A1918] via-[#2B2A29]/90 to-[#2B2A29]/60"></div>
        <div className="absolute inset-0 bg-radial from-amber-900/20 via-transparent to-black/80"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Text Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs sm:text-sm font-semibold tracking-wide backdrop-blur-xs">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse border border-emerald-300"></span>
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>100% Pure Vegetarian • AC Family Dining</span>
            </div>

            {/* Headline */}
            <div className="space-y-2">
              <h1 className="font-serif text-4xl sm:text-6xl xl:text-7xl font-bold text-white tracking-tight leading-none">
                GRAND AMRIT <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E05A47] via-[#D4A373] to-amber-200">
                  DHABA
                </span>
              </h1>
              <p className="font-serif italic text-xl sm:text-2xl text-amber-100 font-normal pt-2">
                &ldquo;Authentic Punjabi & South Indian Delicacies&rdquo;
              </p>
            </div>

            {/* Subtext Description */}
            <p className="text-gray-300 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed font-light">
              Welcome to Muthangi Patancheru&apos;s premier vegetarian landmark. Indulge in authentic Dal Makhani, Paneer Butter Masala, clay oven tandoori naans, rich thalis, Patiala Lassi, and fresh pure ghee sweets.
            </p>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
              {/* Swiggy Button */}
              <a
                href="https://www.swiggy.com/menu/394174?source=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2.5 px-5 py-3.5 rounded-xl bg-[#FC8019] hover:bg-[#e66f0d] text-white font-bold text-base shadow-lg shadow-[#FC8019]/30 hover:shadow-xl transition-all hover:-translate-y-0.5 active:translate-y-0"
                id="btn-hero-swiggy"
              >
                <ShoppingBag className="w-5 h-5 text-white" />
                <span>Order on Swiggy</span>
              </a>

              {/* Order on Zomato Button */}
              <a
                href="https://zomato.onelink.me/xqzv/ko3smorp"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2.5 px-5 py-3.5 rounded-xl bg-[#E23744] hover:bg-[#cb202d] text-white font-bold text-base shadow-lg shadow-[#E23744]/30 hover:shadow-xl transition-all hover:-translate-y-0.5 active:translate-y-0"
                id="btn-hero-zomato"
              >
                <ShoppingBag className="w-5 h-5 text-white" />
                <span>Order on Zomato</span>
              </a>

              {/* View Menu Button */}
              <button
                onClick={onViewMenuClick}
                className="group flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#B83A24] hover:bg-[#9E2A2B] text-white font-semibold text-base shadow-lg shadow-[#B83A24]/30 hover:shadow-xl transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                id="btn-hero-view-menu"
              >
                <Utensils className="w-5 h-5 text-amber-200" />
                <span>View Menu</span>
              </button>

              {/* Get Directions Button */}
              <a
                href="https://www.google.com/maps/search/?api=1&query=Grand+Amrit+Dhaba+3-92+Muthangi+Patancheru+Hyderabad+Telangana+502300"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-base border border-white/20 backdrop-blur-md transition-all hover:-translate-y-0.5"
                id="btn-hero-get-directions"
              >
                <MapPin className="w-5 h-5 text-amber-400" />
                <span>Directions</span>
              </a>
            </div>

            {/* Quick Feature Highlights Bar */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-4 text-gray-300 text-xs sm:text-sm">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <div>
                  <p className="font-semibold text-white">7:00 AM - 11:00 PM</p>
                  <p className="text-[11px] text-gray-400">Open 7 Days</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <div>
                  <p className="font-semibold text-white">NH 65, Muthangi</p>
                  <p className="text-[11px] text-gray-400">Patancheru, Hyd</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                <div>
                  <p className="font-semibold text-white">Family AC Dining</p>
                  <p className="text-[11px] text-gray-400">Ample Parking & Sweets</p>
                </div>
              </div>
            </div>

          </div>

          {/* Hero Visual Display Card */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <div className="relative rounded-2xl overflow-hidden border-2 border-amber-500/20 shadow-2xl group">
              <img
                src={dalMakhaniSingleImg}
                alt="Slow-cooked Dal Makhani in Copper Handi"
                className="w-full h-[360px] sm:h-[440px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              
              {/* Subtle Gradient & Badge Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="px-2.5 py-1 text-[11px] font-bold bg-[#B83A24] text-white rounded-md tracking-wider uppercase">
                      Chef&apos;s Special
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mt-1">
                      Authentic Dal Makhani & Paneer Specials
                    </h3>
                  </div>
                  <div className="text-right">
                    <span className="block text-xs text-amber-200">Fresh & Authentic</span>
                    <span className="text-sm font-semibold text-emerald-400">100% Veg</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Floating Emblem */}
            <div className="absolute -bottom-5 -left-5 bg-[#FAF7F2] text-[#2B2A29] p-4 rounded-xl shadow-xl border border-[#E8DFC8] hidden sm:flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#1E3F20] text-white flex items-center justify-center font-bold">
                <Award className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#B83A24]">Pure Ghee Prep</p>
                <p className="text-xs text-gray-600 font-medium">Authentic Taste & Hygiene Guaranteed</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
