import React, { useState, useEffect } from 'react';
import { Menu as MenuIcon, X, Phone, UtensilsCrossed, MapPin, ShoppingBag } from 'lucide-react';

interface NavbarProps {}

export const Navbar: React.FC<NavbarProps> = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const sections = ['home', 'specialities', 'menu', 'about', 'why-us', 'gallery', 'location', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'Specialities', href: '#specialities', id: 'specialities' },
    { name: 'Full Menu', href: '#menu', id: 'menu' },
    { name: 'About Us', href: '#about', id: 'about' },
    { name: 'Why Us', href: '#why-us', id: 'why-us' },
    { name: 'Gallery', href: '#gallery', id: 'gallery' },
    { name: 'Location', href: '#location', id: 'location' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FAF7F2]/95 backdrop-blur-md shadow-md py-3 border-b border-[#E8DFC8]'
          : 'bg-gradient-to-b from-[#2B2A29]/80 via-[#2B2A29]/40 to-transparent py-4 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & Brand */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="flex items-center gap-3 group focus:outline-hidden"
            id="nav-logo"
          >
            <div className="relative w-10 h-10 rounded-full bg-[#B83A24] text-white flex items-center justify-center font-serif text-xl font-bold shadow-sm group-hover:bg-[#9E2A2B] transition-colors">
              <span className="leading-none">GA</span>
              {/* Green Veg Indicator Icon Badge */}
              <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-white border border-emerald-600 rounded-xs flex items-center justify-center shadow-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
              </span>
            </div>
            <div className="flex flex-col">
              <span
                className={`font-serif text-lg sm:text-xl font-bold tracking-tight leading-none ${
                  isScrolled ? 'text-[#2B2A29]' : 'text-white'
                }`}
              >
                GRAND AMRIT <span className="text-[#B83A24]">DHABA</span>
              </span>
              <span
                className={`text-[10px] font-medium tracking-wider uppercase mt-1 ${
                  isScrolled ? 'text-[#6B655F]' : 'text-amber-200'
                }`}
              >
                100% Pure Veg • Family Dining
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`px-3 py-1.5 text-xs xl:text-sm font-medium rounded-md transition-colors ${
                    isScrolled
                      ? isActive
                        ? 'text-[#B83A24] font-semibold bg-[#B83A24]/10'
                        : 'text-[#4A4540] hover:text-[#B83A24] hover:bg-[#FAF0E6]'
                      : isActive
                      ? 'text-amber-300 font-semibold bg-white/10'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="hidden sm:flex items-center gap-2 xl:gap-2.5">
            <a
              href="https://www.swiggy.com/menu/394174?source=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-2 text-xs xl:text-sm font-bold rounded-lg bg-[#FC8019] hover:bg-[#e66f0d] text-white shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
              id="btn-nav-swiggy"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Swiggy</span>
            </a>

            <a
              href="https://zomato.onelink.me/xqzv/ko3smorp"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-2 text-xs xl:text-sm font-bold rounded-lg bg-[#E23744] hover:bg-[#cb202d] text-white shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
              id="btn-nav-zomato"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Zomato</span>
            </a>

            <a
              href="tel:+919876543210"
              className={`flex items-center gap-2 px-3 py-2 text-xs xl:text-sm font-medium rounded-lg border transition-all ${
                isScrolled
                  ? 'border-[#D4A373] text-[#2B2A29] hover:bg-[#FAF0E6]'
                  : 'border-white/30 text-white hover:bg-white/10'
              }`}
              id="btn-nav-call"
            >
              <Phone className="w-4 h-4 text-[#B83A24]" />
              <span className="hidden md:inline">Call Us</span>
            </a>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Grand+Amrit+Dhaba+3-92+Muthangi+Patancheru+Hyderabad+Telangana+502300"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3.5 py-2 text-xs xl:text-sm font-semibold rounded-lg bg-[#B83A24] hover:bg-[#9E2A2B] text-white shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
              id="btn-nav-directions"
            >
              <MapPin className="w-4 h-4" />
              <span className="hidden xl:inline">Get Directions</span>
              <span className="xl:hidden">Maps</span>
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg focus:outline-hidden ${
                isScrolled ? 'text-[#2B2A29] hover:bg-[#FAF0E6]' : 'text-white hover:bg-white/10'
              }`}
              aria-label="Toggle Navigation Menu"
              id="btn-mobile-hamburger"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Slide-over Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF7F2] border-b border-[#E8DFC8] shadow-xl animate-in slide-in-from-top duration-200">
          <div className="px-4 pt-3 pb-6 space-y-2">
            <div className="p-3 bg-[#FAF0E6] rounded-lg border border-[#E8DFC8] mb-3 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-[#B83A24]">Grand Amrit Dhaba</p>
                <p className="text-[11px] text-[#6B655F]">Muthangi, Patancheru • 100% Veg</p>
              </div>
              <span className="px-2 py-0.5 text-[10px] font-semibold bg-emerald-100 text-emerald-800 rounded-full">
                Open Daily 7 AM - 11 PM
              </span>
            </div>

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`block px-4 py-2.5 rounded-lg text-base font-medium transition-colors ${
                  activeSection === link.id
                    ? 'bg-[#B83A24] text-white font-semibold'
                    : 'text-[#2B2A29] hover:bg-[#FAF0E6]'
                }`}
              >
                {link.name}
              </a>
            ))}

            <div className="pt-4 border-t border-[#E8DFC8] space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <a
                  href="https://www.swiggy.com/menu/394174?source=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-1.5 py-2.5 px-3 bg-[#FC8019] hover:bg-[#e66f0d] text-white text-xs font-bold rounded-lg shadow-sm"
                  id="btn-mobile-nav-swiggy"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Order Swiggy</span>
                </a>
                <a
                  href="https://zomato.onelink.me/xqzv/ko3smorp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-1.5 py-2.5 px-3 bg-[#E23744] hover:bg-[#cb202d] text-white text-xs font-bold rounded-lg shadow-sm"
                  id="btn-mobile-nav-zomato"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Order Zomato</span>
                </a>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href="tel:+919876543210"
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-3 bg-[#B83A24] text-white text-xs font-semibold rounded-lg shadow-xs"
                >
                  <Phone className="w-4 h-4" />
                  Call Us
                </a>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Grand+Amrit+Dhaba+3-92+Muthangi+Patancheru+Hyderabad+Telangana+502300"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-3 bg-[#1E3F20] text-white text-xs font-semibold rounded-lg shadow-xs"
                >
                  <MapPin className="w-4 h-4" />
                  Directions
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
