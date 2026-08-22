import React, { useState, useMemo } from 'react';
import { MENU_ITEMS } from './data/menuData';
import { MenuCategory } from './types';

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Introduction } from './components/Introduction';
import { FeaturedSpecialities } from './components/FeaturedSpecialities';
import { FullMenu } from './components/FullMenu';
import { AboutUs } from './components/AboutUs';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Gallery } from './components/Gallery';
import { LocationSection } from './components/LocationSection';
import { ContactSection } from './components/ContactSection';
import { MobileBottomBar } from './components/MobileBottomBar';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Filter specialities for "Our Specialities" section (first 8 bestsellers or featured)
  const specialities = useMemo(() => {
    return MENU_ITEMS.filter((item) => item.isBestseller).slice(0, 8);
  }, []);

  const handleCategorySelectFromSpecialities = (category: MenuCategory) => {
    setSelectedCategory(category);
    const menuEl = document.getElementById('menu');
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleViewMenuClick = () => {
    const menuEl = document.getElementById('menu');
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#2B2A29] antialiased selection:bg-[#B83A24] selection:text-white">
      {/* Navigation Header */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero onViewMenuClick={handleViewMenuClick} />

        {/* 2. Introduction Section */}
        <Introduction />

        {/* 3. Featured Specialities */}
        <FeaturedSpecialities
          specialities={specialities}
          onSelectCategory={handleCategorySelectFromSpecialities}
        />

        {/* 4. Full Menu */}
        <FullMenu
          items={MENU_ITEMS}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        {/* 5. About Us */}
        <AboutUs />

        {/* 6. Why Choose Us */}
        <WhyChooseUs />

        {/* 7. Gallery */}
        <Gallery />

        {/* 8. Location Section */}
        <LocationSection />

        {/* 9. Contact & Information */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile Sticky Action Bar */}
      <MobileBottomBar />
    </div>
  );
}
