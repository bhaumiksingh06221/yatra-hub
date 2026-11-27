import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, Users } from 'lucide-react';
import { HERO_SLIDES, WHATS_NEW_TICKER, DESTINATIONS_LIST } from '../data/travelData';

export default function HeroSection({ onSearch }) {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);
  const [searchType, setSearchType] = useState('tour'); // tour | hotels | treks
  const [destination, setDestination] = useState('');
  const [state, setState] = useState('All');
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState('2');
  const [ticker, setTicker] = useState(0);

  // Auto-rotate hero slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(c => (c + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Auto-advance ticker
  useEffect(() => {
    const t = setInterval(() => {
      setTicker(c => (c + 1) % WHATS_NEW_TICKER.length);
    }, 4000);
    return () => clearInterval(t);
  }, []);

  const slide = HERO_SLIDES[current];

  const handleSearchExecute = () => {
    const params = new URLSearchParams();
    if (state && state !== 'All') params.set('state', state);
    if (destination) params.set('q', destination);
    if (date) params.set('date', date);
    if (guests) params.set('guests', guests);
    onSearch && onSearch({ type: searchType, state, destination, date, guests });
    navigate(`/hotels?${params.toString()}`);
  };

  return (
    <div className="relative">
      {/* ===== FULLSCREEN HERO ===== */}
      <div className="relative min-h-[470px] sm:min-h-[540px] md:min-h-[600px] lg:h-[80vh] lg:max-h-[820px] overflow-hidden flex items-center justify-center">
        {/* Background Slides */}
        {HERO_SLIDES.map((s, i) => (
          <div
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${i === current ? 'opacity-100' : 'opacity-0'}`}
          >
            <img
              src={s.image}
              alt={s.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/75" />
          </div>
        ))}

        {/* Slide Dots */}
        <div className="absolute bottom-20 sm:bottom-24 md:bottom-28 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrent(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${i === current ? 'bg-[#e6513b] w-7' : 'bg-white/60 w-2.5 hover:bg-white'}`}
            />
          ))}
        </div>

        {/* Hero Text */}
        <div className="relative z-10 w-full max-w-5xl text-center text-white px-4 pt-10 pb-24 sm:pb-32">
          <span className="inline-block text-[10px] sm:text-xs md:text-sm font-bold tracking-widest uppercase text-[#f9b234] mb-2 sm:mb-3 bg-black/45 backdrop-blur-xs px-3 py-1 rounded-full">
            {slide.tag}
          </span>
          <h1 className="hero-fluid-title font-black tracking-tight uppercase drop-shadow-md break-words">
            {slide.title}
          </h1>
          <p className="mt-2 sm:mt-3 text-base sm:text-2xl md:text-3xl font-light italic text-white/95 drop-shadow-sm">
            {slide.subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="mt-6 sm:mt-8 flex flex-wrap gap-3 justify-center">
            <Link
              to="/hotels"
              className="min-h-[44px] inline-flex items-center justify-center px-6 sm:px-8 py-3 bg-[#e6513b] hover:bg-[#c9402c] text-white font-bold rounded-full shadow-lg transition-all text-xs sm:text-sm active:scale-95 whitespace-nowrap"
            >
              Explore Packages
            </Link>
            <Link
              to="/destinations"
              className="min-h-[44px] inline-flex items-center justify-center px-6 sm:px-8 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white font-bold rounded-full border border-white/40 transition-all text-xs sm:text-sm active:scale-95 whitespace-nowrap"
            >
              View Destinations
            </Link>
          </div>
        </div>
      </div>

      {/* ===== SEARCH BAR (floats over hero bottom) ===== */}
      <div className="relative -mt-12 sm:-mt-16 md:-mt-20 max-w-5xl mx-auto px-3 sm:px-6 z-20">
        <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden">
          {/* Tab Toggle */}
          <div className="flex border-b border-slate-100 overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => setSearchType('tour')}
              className={`flex-1 min-w-[130px] min-h-[44px] px-3 py-3 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
                searchType === 'tour'
                  ? 'bg-[#e6513b] text-white'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              🏔️ Tour Packages
            </button>
            <button
              type="button"
              onClick={() => setSearchType('hotels')}
              className={`flex-1 min-w-[130px] min-h-[44px] px-3 py-3 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
                searchType === 'hotels'
                  ? 'bg-[#e6513b] text-white'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              🏡 Hotels &amp; Stays
            </button>
            <button
              type="button"
              onClick={() => setSearchType('treks')}
              className={`flex-1 min-w-[140px] min-h-[44px] px-3 py-3 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
                searchType === 'treks'
                  ? 'bg-[#e6513b] text-white'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              🥾 Treks &amp; Expeditions
            </button>
          </div>

          {/* Search Row */}
          <div className="p-3 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
            {/* State Filter */}
            <div className="flex flex-col gap-1 lg:col-span-3 min-w-0">
              <label className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400">State</label>
              <select
                value={state}
                onChange={e => setState(e.target.value)}
                aria-label="State"
                className="w-full min-h-[42px] border border-slate-200 rounded-xl px-3 py-2 text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-[#e6513b] bg-white"
              >
                <option value="All">All States</option>
                <option value="Himachal Pradesh">Himachal Pradesh</option>
                <option value="Uttarakhand">Uttarakhand</option>
              </select>
            </div>

            {/* Destination */}
            <div className="flex flex-col gap-1 lg:col-span-3 min-w-0">
              <label className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400">Destination</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
                <input
                  list="dest-list"
                  placeholder="Where to go?"
                  value={destination}
                  onChange={e => setDestination(e.target.value)}
                  aria-label="Destination"
                  className="pl-8 pr-3 py-2 min-h-[42px] w-full border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-[#e6513b]"
                />
                <datalist id="dest-list">
                  {DESTINATIONS_LIST.map(d => (
                    <option key={d.id} value={d.name}>{d.name} — {d.state}</option>
                  ))}
                </datalist>
              </div>
            </div>

            {/* Date */}
            <div className="flex flex-col gap-1 lg:col-span-3 min-w-0">
              <label className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400">Travel Date</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
                <input
                  type="date"
                  value={date}
                  onChange={e => setDate(e.target.value)}
                  aria-label="Travel Date"
                  className="pl-8 pr-3 py-2 min-h-[42px] w-full border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-[#e6513b] bg-white"
                />
              </div>
            </div>

            {/* Guests + Search Button */}
            <div className="flex flex-col sm:flex-row gap-2 lg:col-span-3 min-w-0">
              <div className="flex-1 flex flex-col gap-1 min-w-0">
                <label className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400">Travelers</label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
                  <select
                    value={guests}
                    onChange={e => setGuests(e.target.value)}
                    aria-label="Travelers"
                    className="pl-8 pr-2 py-2 min-h-[42px] w-full border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-[#e6513b] bg-white"
                  >
                    <option value="1">1 (Solo)</option>
                    <option value="2">2 (Couple)</option>
                    <option value="4">4 (Family)</option>
                    <option value="6">6 (Group)</option>
                    <option value="10">10+</option>
                  </select>
                </div>
              </div>

              <div className="flex items-end shrink-0">
                <button
                  type="button"
                  onClick={handleSearchExecute}
                  className="w-full sm:w-12 h-[42px] bg-[#e6513b] hover:bg-[#c9402c] text-white rounded-xl flex items-center justify-center gap-2 transition-colors shadow active:scale-95"
                  title="Search Tours & Stays"
                  aria-label="Search Tours and Stays"
                >
                  <span className="sm:hidden font-bold text-xs">Search</span>
                  <Search className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== WHAT'S NEW TICKER ===== */}
      <div className="max-w-5xl mx-auto px-3 sm:px-6 mt-4 mb-2">
        <div className="flex items-center gap-2 sm:gap-3 bg-[#f9b234]/10 border border-[#f9b234]/30 rounded-xl px-3 sm:px-4 py-2 sm:py-2.5">
          <span className="shrink-0 text-[10px] sm:text-xs font-black uppercase text-[#e6513b] bg-[#e6513b]/10 px-2 py-0.5 rounded">
            What's New
          </span>
          <p className="text-[11px] sm:text-xs font-medium text-slate-700 truncate min-w-0">
            {WHATS_NEW_TICKER[ticker]}
          </p>
        </div>
      </div>
    </div>
  );
}
