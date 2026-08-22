import React, { useState } from 'react';
import { MapPin, Navigation, Copy, Check, Car, ExternalLink, Clock } from 'lucide-react';

export const LocationSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const fullAddress = "3-92, Muthangi, Patancheru, Hyderabad, Telangana 502300, India";
  const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Grand+Amrit+Dhaba+3-92+Muthangi+Patancheru+Hyderabad+Telangana+502300";

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(fullAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="location" className="py-20 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-semibold uppercase tracking-widest">
            <MapPin className="w-3.5 h-3.5" />
            <span>Find Us Easily</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#2B2A29]">
            Visit Grand Amrit Dhaba
          </h2>
          <p className="text-[#6B655F] text-sm sm:text-base">
            Strategically located on the Patancheru Muthangi corridor with easy access, ample parking, and comfortable family dining.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Location Info Card */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-2xl border border-[#E8DFC8] shadow-sm flex flex-col justify-between space-y-6">
            
            <div className="space-y-6">
              {/* Address Header */}
              <div className="flex items-start gap-4">
                <div className="p-3.5 rounded-2xl bg-[#B83A24] text-white shrink-0 shadow-md">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif font-bold text-xl text-[#2B2A29]">
                    Restaurant Location
                  </h3>
                  <p className="text-sm text-[#524C46] leading-relaxed font-medium">
                    3-92, Muthangi, Patancheru,<br />
                    Hyderabad, Telangana 502300, India
                  </p>
                </div>
              </div>

              {/* Copy Address Button */}
              <button
                onClick={handleCopyAddress}
                className="w-full py-2.5 px-4 rounded-xl border border-[#E8DFC8] bg-[#FAF0E6] text-[#2B2A29] text-xs font-semibold flex items-center justify-center gap-2 hover:bg-[#FAF7F2] transition-colors"
                id="btn-copy-address"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span className="text-emerald-700">Address Copied to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#8C847C]" />
                    <span>Copy Full Address</span>
                  </>
                )}
              </button>

              {/* Highway & Nearby Landmarks List */}
              <div className="space-y-3 pt-3 border-t border-[#F2EBE1]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#B83A24]">
                  Key Nearby Landmarks
                </h4>
                
                <div className="space-y-2 text-xs sm:text-sm text-[#524C46]">
                  <div className="flex items-center gap-2.5">
                    <Car className="w-4 h-4 text-amber-700 shrink-0" />
                    <span>Near Mumbai Highway (NH 65) / Outer Ring Road (ORR) Muthangi Exit</span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>Open 7 Days a Week: <strong>7:00 AM – 11:00 PM</strong></span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0"></span>
                    <span>Ample Free On-Site Parking for Cars & Buses</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Get Directions Primary CTA */}
            <div className="pt-4 border-t border-[#F2EBE1]">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-xl bg-[#1E3F20] hover:bg-[#152D16] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-md transition-all hover:-translate-y-0.5"
                id="btn-location-get-directions"
              >
                <Navigation className="w-5 h-5 text-amber-300" />
                <span>Get Directions in Google Maps</span>
                <ExternalLink className="w-4 h-4 ml-auto text-gray-300" />
              </a>
            </div>

          </div>

          {/* Embedded Map Container */}
          <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-[#E8DFC8] shadow-sm bg-white relative min-h-[380px] lg:min-h-full">
            <iframe
              title="Grand Amrit Dhaba Exact Google Maps Location"
              src="https://maps.google.com/maps?q=Grand+Amrit+Dhaba,+NH+65,+Muthangi,+Patancheru,+Telangana+502300&t=&z=16&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full min-h-[380px] border-0"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>

            {/* Overlay Map Badge */}
            <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md p-3 rounded-xl border border-[#E8DFC8] shadow-md hidden sm:flex items-center gap-3 max-w-xs">
              <div className="w-9 h-9 rounded-lg bg-[#B83A24] text-white flex items-center justify-center font-bold text-sm shrink-0">
                GA
              </div>
              <div>
                <p className="text-xs font-bold text-[#2B2A29]">Grand Amrit Dhaba</p>
                <p className="text-[11px] text-[#6B655F]">NH 65, Muthangi, Patancheru</p>
              </div>
            </div>

            {/* Mobile / Direct Navigation Overlay Button */}
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 right-4 bg-[#B83A24] text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-lg flex items-center gap-2 hover:bg-[#9E2A2B] transition-transform active:scale-95"
              id="btn-map-overlay-open"
            >
              <Navigation className="w-4 h-4 text-amber-300" />
              <span>Tap for Exact Location in Maps</span>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};
