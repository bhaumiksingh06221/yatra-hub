import React, { useState } from 'react';
import HeroSection from '../components/HeroSection';
import PropertiesSection from '../components/PropertiesSection';
import {
  ThemesSection,
  DestinationsSection,
  PhotoGallerySection,
  VideoGallerySection,
  TourOperatorsSection
} from '../components/ContentSections';

export default function Home() {
  const [filterState, setFilterState] = useState('All');

  return (
    <div>
      {/* Hero + Search */}
      <HeroSection onSearch={(criteria) => {
        if (criteria.state && criteria.state !== 'All') setFilterState(criteria.state);
      }} />

      {/* State Filter Tab Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-10">
        <div className="flex gap-2.5 sm:gap-3 flex-wrap">
          {['All', 'Himachal Pradesh', 'Uttarakhand'].map(s => (
            <button
              key={s}
              type="button"
              onClick={() => setFilterState(s)}
              className={`px-4 sm:px-5 py-2.5 min-h-[44px] rounded-full text-xs sm:text-sm font-bold border transition-all ${
                filterState === s
                  ? 'bg-[#e6513b] text-white border-[#e6513b] shadow'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-[#e6513b] hover:text-[#e6513b]'
              }`}
            >
              {s === 'All' ? '🏔️ All States' : s === 'Himachal Pradesh' ? '🏔️ Himachal Pradesh' : '🌿 Uttarakhand'}
            </button>
          ))}
        </div>
      </div>

      {/* Properties */}
      <PropertiesSection filterState={filterState} />

      {/* Themes */}
      <ThemesSection />

      {/* Destinations */}
      <DestinationsSection />

      {/* Photo Gallery */}
      <PhotoGallerySection />

      {/* Video Gallery */}
      <VideoGallerySection />

      {/* Tour Operators */}
      <TourOperatorsSection />
    </div>
  );
}
