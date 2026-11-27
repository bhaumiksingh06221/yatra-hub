import React from 'react';
import { ThemesSection } from '../components/ContentSections';

export default function Themes() {
  return (
    <div className="pt-6 sm:pt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-4 sm:pb-6">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900">Explore by Theme</h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-2">Choose a travel style that matches your passion across Himachal &amp; Uttarakhand</p>
      </div>
      <ThemesSection />
    </div>
  );
}
