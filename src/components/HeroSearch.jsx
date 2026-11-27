import React, { useState } from 'react';
import { Search, MapPin, Calendar, Users, ArrowRightLeft, Sparkles, SlidersHorizontal } from 'lucide-react';

export default function HeroSearch({ onSearch, activeFilter, setActiveFilter }) {
  const [activeTab, setActiveTab] = useState('tours'); // 'tours' | 'stays' | 'cabs' | 'treks'
  const [tripType, setTripType] = useState('himachal'); // 'himachal' | 'uttarakhand' | 'combo'
  const [fromCity, setFromCity] = useState('Delhi NCR');
  const [destination, setDestination] = useState('All Destinations');
  const [dates, setDates] = useState('Apr - Jun 2026');
  const [travelers, setTravelers] = useState('2 Travelers (Couple)');

  const handleSearchSubmit = (e) => {
    e?.preventDefault();
    onSearch({
      tab: activeTab,
      state: tripType,
      destination,
      travelers
    });
  };

  return (
    <div className="relative pt-6 pb-20 md:pb-28 overflow-hidden bg-gradient-to-b from-sky-50/60 via-slate-50 to-white">
      {/* Background soft ambient gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-tr from-sky-100/40 via-teal-50/30 to-blue-100/30 blur-3xl -z-10 pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Hero Container matching reference aesthetic */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200/70 bg-slate-900 min-h-[480px] md:min-h-[580px] flex flex-col justify-between">
          
          {/* Background Hero Image with smooth overlay */}
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=2000&q=85" 
              alt="Himachal and Uttarakhand Himalayas resort"
              className="w-full h-full object-cover object-center scale-105 hover:scale-100 transition-transform duration-1000 ease-out"
            />
            {/* Cinematic Gradient Vignette like the reference */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-slate-900/30" />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/40 to-transparent" />
          </div>

          {/* Top Hero Pill Tags */}
          <div className="relative z-10 p-6 sm:p-10 flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md border border-white/30 text-white px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Government Registered Local Tour Operator</span>
            </div>

            <div className="hidden sm:flex items-center gap-3 text-xs text-white/90 font-medium">
              <span className="bg-emerald-500/80 text-white px-2.5 py-1 rounded-full">★ 4.9/5 Rating</span>
              <span>12,000+ Happy Indian Travelers</span>
            </div>
          </div>

          {/* Hero Headline & Subtitle */}
          <div className="relative z-10 px-6 sm:px-10 max-w-3xl pb-16 md:pb-28">
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.12]">
              Find Your Perfect Himalayan Journey, Anytime.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-200/95 max-w-2xl font-normal leading-relaxed">
              Handcrafted tours across Himachal Pradesh & Uttarakhand. From snow-peaked Manali cottages and Spiti 4x4 safaris to divine Kedarnath yatras and Rishikesh river glamping.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button 
                onClick={() => {
                  const element = document.getElementById('featured-packages');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group inline-flex items-center gap-2.5 bg-white text-slate-900 hover:bg-slate-100 font-semibold px-6 py-3 rounded-full shadow-lg transition-all active:scale-95 text-sm"
              >
                <span>Explore Packages</span>
                <span className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-xs">
                  ↗
                </span>
              </button>

              <div className="flex items-center gap-2 text-white/80 text-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                Instant custom quote in 15 minutes
              </div>
            </div>
          </div>

          {/* Bottom Gradient Fade */}
          <div className="relative z-0 h-10 w-full" />
        </div>

        {/* Floating Glassmorphic Search / Booking Bar (The Reference Card Feature) */}
        <div className="relative z-20 -mt-12 md:-mt-20 max-w-5xl mx-auto px-2 sm:px-4">
          <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-4 sm:p-6 shadow-2xl border border-slate-100">
            
            {/* Search Category Tabs (Hotels, Tours, Treks, Cabs) */}
            <div className="flex items-center gap-2 sm:gap-3 border-b border-slate-100 pb-4 overflow-x-auto no-scrollbar">
              <button
                type="button"
                onClick={() => setActiveTab('tours')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                  activeTab === 'tours'
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <span>🏔️ Tour Packages</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('stays')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                  activeTab === 'stays'
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <span>🏡 Mountain Cottages & Stays</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('treks')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                  activeTab === 'treks'
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <span>🥾 Treks & Expeditions</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('cabs')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                  activeTab === 'cabs'
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <span>🚙 4x4 & Innova Transfers</span>
              </button>
            </div>

            {/* Radio Filter: Himachal vs Uttarakhand vs Combo */}
            <div className="pt-4 pb-3 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-700">
              <span className="text-slate-400 font-normal">State Region:</span>
              <label className="flex items-center gap-2 cursor-pointer hover:text-slate-900">
                <input
                  type="radio"
                  name="stateFilter"
                  checked={tripType === 'all'}
                  onChange={() => { setTripType('all'); setActiveFilter('all'); }}
                  className="accent-slate-900 w-4 h-4 cursor-pointer"
                />
                <span>All Himalayan Circuits</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer hover:text-slate-900">
                <input
                  type="radio"
                  name="stateFilter"
                  checked={tripType === 'Himachal Pradesh'}
                  onChange={() => { setTripType('Himachal Pradesh'); setActiveFilter('Himachal Pradesh'); }}
                  className="accent-slate-900 w-4 h-4 cursor-pointer"
                />
                <span className="font-semibold text-sky-800">Himachal Pradesh (Manali, Spiti, Kasol)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer hover:text-slate-900">
                <input
                  type="radio"
                  name="stateFilter"
                  checked={tripType === 'Uttarakhand'}
                  onChange={() => { setTripType('Uttarakhand'); setActiveFilter('Uttarakhand'); }}
                  className="accent-slate-900 w-4 h-4 cursor-pointer"
                />
                <span className="font-semibold text-emerald-800">Uttarakhand (Kedarnath, Rishikesh, Auli)</span>
              </label>
            </div>

            {/* Input Selectors Grid */}
            <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-2">
              
              {/* Pickup City */}
              <div className="md:col-span-3 bg-slate-50/80 hover:bg-slate-50 border border-slate-200/80 rounded-2xl p-3 text-left transition-colors">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-sky-600" />
                  <span>Pickup Location</span>
                </div>
                <select
                  value={fromCity}
                  onChange={(e) => setFromCity(e.target.value)}
                  aria-label="Pickup Location"
                  className="mt-1 w-full bg-transparent font-semibold text-slate-800 text-sm focus:outline-none cursor-pointer"
                >
                  <option value="Delhi NCR">Delhi NCR / Airport</option>
                  <option value="Chandigarh">Chandigarh (Airport / Rly)</option>
                  <option value="Dehradun">Dehradun / Haridwar</option>
                  <option value="Ambala">Ambala Cantt</option>
                  <option value="Direct in Manali">Direct in Manali/Shimla</option>
                </select>
              </div>

              {/* Destination Dropdown */}
              <div className="md:col-span-3 bg-slate-50/80 hover:bg-slate-50 border border-slate-200/80 rounded-2xl p-3 text-left transition-colors">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Destination Circuit</span>
                </div>
                <select
                  value={destination}
                  onChange={(e) => {
                    setDestination(e.target.value);
                  }}
                  aria-label="Destination Circuit"
                  className="mt-1 w-full bg-transparent font-semibold text-slate-800 text-sm focus:outline-none cursor-pointer"
                >
                  <option value="All Destinations">Explore All Destinations</option>
                  <optgroup label="Himachal Pradesh">
                    <option value="Manali">Manali & Solang Valley</option>
                    <option value="Spiti">Spiti Valley 4x4 Expedition</option>
                    <option value="Kasol">Kasol & Parvati Valley</option>
                    <option value="Dharamshala">Dharamshala & McLeodGanj</option>
                    <option value="Jibhi">Jibhi & Tirthan Valley</option>
                  </optgroup>
                  <optgroup label="Uttarakhand">
                    <option value="Rishikesh">Rishikesh & Mussoorie</option>
                    <option value="Kedarnath">Kedarnath & Badrinath Yatra</option>
                    <option value="Auli">Auli Skiing & Chopta</option>
                    <option value="Nainital">Nainital & Jim Corbett Safari</option>
                  </optgroup>
                </select>
              </div>

              {/* Month / Dates */}
              <div className="md:col-span-3 bg-slate-50/80 hover:bg-slate-50 border border-slate-200/80 rounded-2xl p-3 text-left transition-colors">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  <Calendar className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Travel Season / Dates</span>
                </div>
                <select
                  value={dates}
                  onChange={(e) => setDates(e.target.value)}
                  aria-label="Travel Season or Dates"
                  className="mt-1 w-full bg-transparent font-semibold text-slate-800 text-sm focus:outline-none cursor-pointer"
                >
                  <option value="Apr - Jun 2026">Summer Escape (Apr - Jun 2026)</option>
                  <option value="Jul - Sep 2026">Monsoon & Spiti Best (Jul - Sep)</option>
                  <option value="Oct - Nov 2026">Autumn Clear Skies (Oct - Nov)</option>
                  <option value="Dec - Feb 2027">Winter Snow Season (Dec - Feb)</option>
                </select>
              </div>

              {/* Travelers & Search Button */}
              <div className="md:col-span-3 flex items-center gap-2">
                <div className="flex-1 bg-slate-50/80 hover:bg-slate-50 border border-slate-200/80 rounded-2xl p-3 text-left transition-colors">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    <Users className="w-3.5 h-3.5 text-amber-600" />
                    <span>Travelers</span>
                  </div>
                  <select
                    value={travelers}
                    onChange={(e) => setTravelers(e.target.value)}
                    aria-label="Number of Travelers"
                    className="mt-1 w-full bg-transparent font-semibold text-slate-800 text-sm focus:outline-none cursor-pointer"
                  >
                    <option value="2 Travelers (Couple)">2 Travelers (Couple)</option>
                    <option value="Family (3-5 Guests)">Family (3-5 Guests)</option>
                    <option value="Friends Group (6-12)">Friends Group (6-12)</option>
                    <option value="Solo Traveler">Solo Traveler</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="h-[62px] w-[62px] bg-slate-900 hover:bg-slate-800 text-white rounded-2xl flex items-center justify-center shrink-0 shadow-md hover:shadow-lg transition-all active:scale-95"
                  title="Search Tours"
                >
                  <Search className="w-6 h-6" />
                </button>
              </div>

            </form>

            {/* Quick Micro tags */}
            <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between text-xs text-slate-500 gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-semibold text-slate-700">Trending Now:</span>
                <span 
                  onClick={() => { setDestination('Kedarnath'); setActiveFilter('Uttarakhand'); }}
                  className="cursor-pointer hover:text-sky-700 bg-slate-100 hover:bg-sky-50 px-2 py-0.5 rounded-md transition-colors"
                >
                  Kedarnath Yatra 2026
                </span>
                <span 
                  onClick={() => { setDestination('Spiti'); setActiveFilter('Himachal Pradesh'); }}
                  className="cursor-pointer hover:text-sky-700 bg-slate-100 hover:bg-sky-50 px-2 py-0.5 rounded-md transition-colors"
                >
                  Spiti 4x4 Circuit
                </span>
                <span 
                  onClick={() => { setDestination('Auli'); setActiveFilter('Uttarakhand'); }}
                  className="cursor-pointer hover:text-sky-700 bg-slate-100 hover:bg-sky-50 px-2 py-0.5 rounded-md transition-colors"
                >
                  Auli Skiing
                </span>
                <span 
                  onClick={() => { setDestination('Manali'); setActiveFilter('Himachal Pradesh'); }}
                  className="cursor-pointer hover:text-sky-700 bg-slate-100 hover:bg-sky-50 px-2 py-0.5 rounded-md transition-colors"
                >
                  Manali Snow Cottages
                </span>
              </div>

              <div className="text-emerald-700 font-medium flex items-center gap-1">
                <span>🛡️ 100% Refundable Booking Guarantee</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
