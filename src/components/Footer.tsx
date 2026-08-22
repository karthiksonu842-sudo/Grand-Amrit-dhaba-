import React from 'react';
import { MapPin, Phone, Clock, ShieldCheck, Heart, ArrowUp, ShoppingBag, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1C1B1A] text-gray-300 pt-16 pb-24 lg:pb-12 border-t border-amber-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-gray-800">
          
          {/* Brand & Overview */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full bg-[#B83A24] text-white flex items-center justify-center font-serif text-xl font-bold shadow-sm">
                <span>GA</span>
                <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-white border border-emerald-600 rounded-xs flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                </span>
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-white tracking-wide">
                  GRAND AMRIT <span className="text-[#B83A24]">DHABA</span>
                </h3>
                <span className="text-[10px] text-amber-300 uppercase tracking-widest block">
                  100% Pure Vegetarian Family Restaurant
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed max-w-md font-light">
              Serving authentic, freshly prepared vegetarian food with genuine Indian warmth and hospitality. Famous for rich paneer curries, tandoori breads, South Indian tiffins, and Amritsari sweet lassi in Muthangi, Patancheru.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-900/30 border border-emerald-700/40 text-emerald-300 text-xs font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>100% Pure Vegetarian Kitchen Guarantee</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider text-amber-200">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a href="#home" className="hover:text-white transition-colors">Home</a>
              </li>
              <li>
                <a href="#specialities" className="hover:text-white transition-colors">Our Specialities</a>
              </li>
              <li>
                <a href="#menu" className="hover:text-white transition-colors">Full Vegetarian Menu</a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">About Grand Amrit Dhaba</a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-white transition-colors">Why Choose Us</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">Photo Gallery</a>
              </li>
              <li>
                <a href="#location" className="hover:text-white transition-colors">Location & Directions</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">Contact Us</a>
              </li>
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider text-amber-200">
              Visit Us
            </h4>
            
            <div className="space-y-3 text-xs sm:text-sm text-gray-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B83A24] shrink-0 mt-0.5" />
                <span>
                  3-92, Muthangi, Patancheru,<br />
                  Hyderabad, Telangana 502300, India
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>+91 98765 43210 (Placeholder)</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Monday – Sunday: 7:00 AM – 11:00 PM</span>
              </div>

              <div className="pt-2 flex flex-wrap gap-2">
                <a
                  href="https://www.swiggy.com/menu/394174?source=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FC8019] hover:bg-[#e66f0d] text-white text-xs font-bold shadow-sm transition-all"
                  id="btn-footer-swiggy"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Swiggy</span>
                  <ExternalLink className="w-3 h-3 text-amber-100 ml-0.5" />
                </a>

                <a
                  href="https://zomato.onelink.me/xqzv/ko3smorp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#E23744] hover:bg-[#cb202d] text-white text-xs font-bold shadow-sm transition-all"
                  id="btn-footer-zomato"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Zomato</span>
                  <ExternalLink className="w-3 h-3 text-amber-100 ml-0.5" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} Grand Amrit Dhaba, Muthangi, Patancheru. All rights reserved.</p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-gray-400 hover:text-amber-300 transition-colors"
            id="btn-footer-back-to-top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
};
