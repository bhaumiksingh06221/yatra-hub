import React from 'react';
import { DestinationsSection } from '../components/ContentSections';

export default function Destinations() {
  return (
    <div className="pt-6 sm:pt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-4 sm:pb-6">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900">Popular Destinations</h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-2">Iconic locations across Himachal Pradesh and Uttarakhand</p>
      </div>
      <DestinationsSection />
    </div>
  );
}
