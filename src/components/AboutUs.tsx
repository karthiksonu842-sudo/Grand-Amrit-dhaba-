import React from 'react';
import { Heart, Sparkles, ShieldCheck, Users, Flame } from 'lucide-react';
import interiorImg from '../assets/images/dining_hall_interior_1787413501021.jpg';

export const AboutUs: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-[#F4EFE6] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Image Showcase */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border-2 border-[#E8DFC8]">
              <img
                src={interiorImg}
                alt="Grand Amrit Dhaba AC Dining Atmosphere"
                className="w-full h-[400px] sm:h-[480px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
              
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                <span className="px-2.5 py-1 bg-amber-500 text-white font-bold text-[10px] rounded-md uppercase tracking-wider">
                  Muthangi, Patancheru
                </span>
                <p className="font-serif text-xl font-bold">
                  Warm AC Dining & Authentic Culinary Artistry
                </p>
              </div>
            </div>

            {/* Overlapping Badge Card */}
            <div className="absolute -bottom-6 -right-6 bg-white p-5 rounded-2xl shadow-xl border border-[#E8DFC8] hidden sm:block max-w-xs">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#1E3F20] text-white flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-6 h-6 text-amber-300" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-[#2B2A29] text-base">
                    100% Pure Veg
                  </h4>
                  <p className="text-xs text-[#6B655F]">
                    Hygienic kitchen with zero non-veg preparation.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B83A24]/10 text-[#B83A24] text-xs font-semibold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>About Grand Amrit Dhaba</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2B2A29] leading-tight">
              A Legacy of Pure Vegetarian Taste & Heartfelt Hospitality
            </h2>

            <p className="text-[#524C46] text-sm sm:text-base leading-relaxed">
              At <strong className="text-[#2B2A29]">Grand Amrit Dhaba</strong>, we believe that great food brings families closer together. Located in Muthangi, Patancheru along the vibrant Hyderabad highway, our restaurant was founded on a commitment to serve authentic, freshly prepared vegetarian meals that honour rich Indian culinary heritage.
            </p>

            <p className="text-[#524C46] text-sm sm:text-base leading-relaxed">
              Every item on our menu — from hand-stretched tandoori naan and creamy paneer butter masala to crisp South Indian dosas and sweet kulhad lassi — is prepared using farm-fresh vegetables, cold-pressed oils, and hand-ground spices.
            </p>

            {/* 4 Core Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3 p-3 bg-white rounded-xl border border-[#E8DFC8]">
                <div className="p-2 rounded-lg bg-[#FAF0E6] text-[#B83A24] shrink-0">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#2B2A29]">Freshly Prepared</h4>
                  <p className="text-xs text-[#6B655F]">Made-to-order dishes with zero preservatives.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-white rounded-xl border border-[#E8DFC8]">
                <div className="p-2 rounded-lg bg-emerald-50 text-emerald-800 shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#2B2A29]">100% Pure Veg</h4>
                  <p className="text-xs text-[#6B655F]">Strict vegetarian standards & pure ghee.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-white rounded-xl border border-[#E8DFC8]">
                <div className="p-2 rounded-lg bg-amber-50 text-amber-800 shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#2B2A29]">Family Dining</h4>
                  <p className="text-xs text-[#6B655F]">Spacious AC hall for families & groups.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-white rounded-xl border border-[#E8DFC8]">
                <div className="p-2 rounded-lg bg-rose-50 text-rose-800 shrink-0">
                  <Heart className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#2B2A29]">Friendly Service</h4>
                  <p className="text-xs text-[#6B655F]">Attentive staff focused on your comfort.</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
