import React, { useState } from 'react';
import { Phone, Clock, MapPin, CheckCircle, ExternalLink, ShieldCheck, Car, Sparkles, ShoppingBag } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const fullAddress = "3-92, Muthangi, Patancheru, Hyderabad, Telangana 502300, India";
  const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Grand+Amrit+Dhaba+3-92+Muthangi+Patancheru+Hyderabad+Telangana+502300";
  const zomatoUrl = "https://zomato.onelink.me/xqzv/ko3smorp";
  const swiggyUrl = "https://www.swiggy.com/menu/394174?source=sharing";

  const handleCopy = () => {
    navigator.clipboard.writeText(fullAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-20 bg-[#F4EFE6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B83A24]/10 text-[#B83A24] text-xs font-semibold uppercase tracking-widest">
            <Phone className="w-3.5 h-3.5" />
            <span>Direct Contact & Visit Info</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#2B2A29]">
            Visit or Call Grand Amrit Dhaba
          </h2>
          <p className="text-[#6B655F] text-sm sm:text-base">
            Stopping by on NH 65 or planning a family gathering? Get in touch directly via phone or navigate straight to our location.
          </p>
        </div>

        {/* Contact Info Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1: Direct Phone Call */}
          <div className="bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-xs flex flex-col justify-between space-y-6 hover:shadow-md transition-shadow">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center shadow-xs">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 block">
                  Direct Phone Call
                </span>
                <h3 className="font-serif text-xl font-bold text-[#2B2A29] mt-1">
                  Hotline & Table Booking
                </h3>
                <p className="text-xs text-[#6B655F] mt-2 leading-relaxed">
                  Call our front desk directly for party hall bookings, family dining, or bulk thali orders.
                </p>
              </div>

              <div className="p-3 bg-emerald-50/60 rounded-xl border border-emerald-200/50">
                <p className="text-xs font-semibold text-emerald-900">Direct Number</p>
                <a
                  href="tel:+919876543210"
                  className="text-base font-extrabold text-[#2B2A29] hover:text-[#B83A24] transition-colors block mt-0.5"
                  id="link-contact-hotline"
                >
                  +91 98765 43210
                </a>
              </div>
            </div>

            <a
              href="tel:+919876543210"
              className="w-full py-3 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-xs transition-colors"
              id="btn-contact-call-now"
            >
              <Phone className="w-4 h-4" />
              <span>Call Restaurant Now</span>
            </a>
          </div>

          {/* Card 2: Swiggy & Zomato Online Order */}
          <div className="bg-white p-6 rounded-2xl border border-amber-200 shadow-xs flex flex-col justify-between space-y-6 hover:shadow-md transition-shadow relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-amber-600 text-white text-[10px] font-extrabold uppercase px-3 py-1 rounded-bl-xl tracking-wider">
              Doorstep Delivery
            </div>

            <div className="space-y-4 pt-1">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center shadow-xs">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-700 block">
                  Online Food Delivery
                </span>
                <h3 className="font-serif text-xl font-bold text-[#2B2A29] mt-1">
                  Swiggy & Zomato
                </h3>
                <p className="text-xs text-[#6B655F] mt-2 leading-relaxed">
                  Get hot, fresh 100% vegetarian dishes delivered directly to your home or office in Muthangi & Patancheru.
                </p>
              </div>

              <div className="p-3 bg-amber-50/60 rounded-xl border border-amber-100">
                <p className="text-[11px] font-semibold text-amber-900">
                  Order online from your favorite delivery platform
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <a
                href={swiggyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-[#FC8019] hover:bg-[#e66f0d] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-all hover:scale-[1.02]"
                id="btn-contact-swiggy"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Order on Swiggy</span>
                <ExternalLink className="w-3.5 h-3.5 ml-auto text-amber-200" />
              </a>

              <a
                href={zomatoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-[#E23744] hover:bg-[#cb202d] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-all hover:scale-[1.02]"
                id="btn-contact-zomato"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Order on Zomato</span>
                <ExternalLink className="w-3.5 h-3.5 ml-auto text-amber-200" />
              </a>
            </div>
          </div>

          {/* Card 3: Physical Address & Location */}
          <div className="bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-xs flex flex-col justify-between space-y-6 hover:shadow-md transition-shadow">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#FAF0E6] text-[#B83A24] flex items-center justify-center shadow-xs">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#B83A24] block">
                  Exact Address
                </span>
                <h3 className="font-serif text-xl font-bold text-[#2B2A29] mt-1">
                  Muthangi, Patancheru
                </h3>
                <p className="text-xs text-[#6B655F] mt-2 leading-relaxed">
                  3-92, Muthangi, Patancheru, Hyderabad, Telangana 502300. Right on NH 65.
                </p>
              </div>

              <button
                onClick={handleCopy}
                className="w-full py-2 px-3 rounded-xl border border-[#E8DFC8] bg-[#FAF0E6] text-xs font-semibold text-[#2B2A29] flex items-center justify-center gap-1.5 hover:bg-[#F2EBE1]"
                id="btn-contact-copy-address"
              >
                {copied ? (
                  <span className="text-emerald-700 flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5" /> Address Copied!
                  </span>
                ) : (
                  <span>Copy Complete Address</span>
                )}
              </button>
            </div>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-xl bg-[#1E3F20] hover:bg-[#152D16] text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-xs transition-colors"
              id="btn-contact-open-maps"
            >
              <MapPin className="w-4 h-4" />
              <span>Open Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5 ml-auto text-amber-300" />
            </a>
          </div>

          {/* Card 4: Opening Hours & Service Info */}
          <div className="bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-xs flex flex-col justify-between space-y-6 hover:shadow-md transition-shadow">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-800 flex items-center justify-center shadow-xs">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-800 block">
                  Service Hours
                </span>
                <h3 className="font-serif text-xl font-bold text-[#2B2A29] mt-1">
                  Open 7 Days a Week
                </h3>
                <p className="text-xs font-semibold text-amber-900 mt-2">
                  Monday – Sunday: <strong>7:00 AM – 11:00 PM</strong>
                </p>
              </div>

              <div className="space-y-2 pt-3 border-t border-[#F2EBE1] text-xs text-[#524C46]">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>100% Pure Veg Kitchen</span>
                </div>
                <div className="flex items-center gap-2">
                  <Car className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>Parking for Cars & Buses</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#B83A24] shrink-0" />
                  <span>AC Family Dining Room</span>
                </div>
              </div>
            </div>

            <div className="p-3 bg-[#FAF0E6] rounded-xl border border-[#E8DFC8] text-center">
              <span className="text-[11px] font-bold text-[#B83A24] uppercase tracking-wider block">
                Serving Breakfast, Lunch & Dinner
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
