import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  MapPin, Users, Star, Check, Filter, Bath, Car, X
} from 'lucide-react';
import { DETAILED_HOTELS } from '../data/detailedData';
import HotelDetailModal from '../components/HotelDetailModal';
import { filterAndSortHotels } from '../utils/bookingUtils';

export default function Hotels() {
  const [searchParams] = useSearchParams();
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [maxPrice, setMaxPrice] = useState(6000);
  const [selectedState, setSelectedState] = useState(searchParams.get('state') || 'All');
  const [selectedRoomTypes, setSelectedRoomTypes] = useState([]);
  const [selectedRestRooms, setSelectedRestRooms] = useState([]);
  const [selectedExperiences, setSelectedExperiences] = useState([]);
  const [selectedDestinations, setSelectedDestinations] = useState([]);
  const [requireTransport, setRequireTransport] = useState(false);
  const [searchLocation, setSearchLocation] = useState(searchParams.get('q') || '');
  const [guestFilter, setGuestFilter] = useState(searchParams.get('guests') || 'All');
  const [checkIn, setCheckIn] = useState(searchParams.get('date') || '2026-11-27');
  const [checkOut, setCheckOut] = useState('2026-11-29');
  const [activeTabCategory, setActiveTabCategory] = useState('All'); // All | Resort | Homestay | Hotel
  const [sortBy, setSortBy] = useState('recommended'); // recommended | low-to-high | high-to-low | rating

  useEffect(() => {
    const stateParam = searchParams.get('state');
    const qParam = searchParams.get('q');
    if (stateParam) setSelectedState(stateParam);
    if (qParam) setSearchLocation(qParam);
  }, [searchParams]);

  const allRoomTypes = ['AC', 'Wooden', 'Non AC', 'Cooler Room', 'Deluxe'];
  const allRestRooms = ['Attached Western Restroom', '24x7 Hot Geyser', 'Heated Bathroom Floor', 'Bathtub'];
  const allExperiences = ['Snow Peak', 'ECO', 'Wild Life', 'Waterfront & Dam', 'Heritage', 'Adventure & Sports'];
  const allDestinations = ['Manali', 'Jibhi', 'Spiti', 'Shimla', 'Rishikesh', 'Auli', 'Nainital', 'Kedarnath'];

  const toggleItem = (setter, value) => {
    setter(prev => prev.includes(value) ? prev.filter(item => item !== value) : [...prev, value]);
  };

  const resetAllFilters = () => {
    setMaxPrice(6000);
    setSelectedState('All');
    setActiveTabCategory('All');
    setSelectedRoomTypes([]);
    setSelectedRestRooms([]);
    setSelectedExperiences([]);
    setSelectedDestinations([]);
    setRequireTransport(false);
    setSearchLocation('');
    setGuestFilter('All');
    setSortBy('recommended');
  };

  const filteredHotels = useMemo(() => {
    return filterAndSortHotels(DETAILED_HOTELS, {
      maxPrice,
      selectedState,
      activeTabCategory,
      guestFilter,
      searchLocation,
      selectedRoomTypes,
      selectedRestRooms,
      requireTransport,
      selectedExperiences,
      selectedDestinations,
      sortBy,
    });
  }, [
    maxPrice, selectedState, activeTabCategory, guestFilter, searchLocation,
    selectedRoomTypes, selectedRestRooms, requireTransport, selectedExperiences,
    selectedDestinations, sortBy
  ]);

  return (
    <div className="bg-slate-50 min-h-screen">

      {/* Top Banner */}
      <div className="relative bg-slate-900 text-white py-12 sm:py-16 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1800&q=80"
          alt="Hotels Banner"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs uppercase font-bold tracking-widest text-[#f9b234] block">
            Himachal Pradesh &amp; Uttarakhand Registered Properties
          </span>
          <h1 className="mt-2 text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight">
            Hotel / Motel / Resort / Homestay
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-slate-300 max-w-2xl">
            Compare room pictures, attached restroom &amp; hot geyser specs, cab transport options, and verified prices across Himachal &amp; Uttarakhand.
          </p>
        </div>
      </div>

      {/* Breadcrumb & Category Subnav */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <div>Home &gt; <span className="font-semibold text-slate-800">Hotels, Resorts &amp; Homestays</span></div>
          <div className="flex items-center gap-1.5 sm:gap-2 font-semibold text-slate-700 overflow-x-auto no-scrollbar max-w-full">
            {[
              { id: 'All', label: 'All Stays' },
              { id: 'Resort', label: 'Resorts' },
              { id: 'Homestay', label: 'Homestays' },
              { id: 'Hotel', label: 'Hotels' }
            ].map(cat => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveTabCategory(cat.id)}
                className={`py-1.5 px-3 rounded-full whitespace-nowrap shrink-0 transition-colors ${
                  activeTabCategory === cat.id ? 'bg-[#e6513b] text-white' : 'hover:text-[#e6513b]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Top Floating Search Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-3 sm:-mt-5 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200/80 p-3 sm:p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">

          <div className="sm:col-span-2 lg:col-span-3 min-w-0">
            <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Where to</label>
            <div className="relative">
              <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Manali, Rishikesh, Spiti, Auli..."
                value={searchLocation}
                onChange={e => setSearchLocation(e.target.value)}
                className="w-full pl-8 pr-3 py-2 min-h-[40px] text-xs font-semibold rounded-xl border border-slate-200 focus:outline-none focus:border-[#e6513b]"
              />
            </div>
          </div>

          <div className="lg:col-span-2 min-w-0">
            <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">State</label>
            <select
              value={selectedState}
              onChange={e => setSelectedState(e.target.value)}
              className="w-full px-3 py-2 min-h-[40px] text-xs font-semibold rounded-xl border border-slate-200 focus:outline-none focus:border-[#e6513b] bg-white"
            >
              <option value="All">All States</option>
              <option value="Himachal Pradesh">Himachal Pradesh</option>
              <option value="Uttarakhand">Uttarakhand</option>
            </select>
          </div>

          <div className="lg:col-span-2 min-w-0">
            <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Start Date</label>
            <input
              type="date"
              value={checkIn}
              onChange={e => setCheckIn(e.target.value)}
              className="w-full px-3 py-2 min-h-[40px] text-xs font-semibold rounded-xl border border-slate-200 focus:outline-none focus:border-[#e6513b]"
            />
          </div>

          <div className="lg:col-span-2 min-w-0">
            <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">End Date</label>
            <input
              type="date"
              value={checkOut}
              onChange={e => setCheckOut(e.target.value)}
              className="w-full px-3 py-2 min-h-[40px] text-xs font-semibold rounded-xl border border-slate-200 focus:outline-none focus:border-[#e6513b]"
            />
          </div>

          <div className="lg:col-span-2 min-w-0">
            <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Guests</label>
            <select
              value={guestFilter}
              onChange={e => setGuestFilter(e.target.value)}
              className="w-full px-3 py-2 min-h-[40px] text-xs font-semibold rounded-xl border border-slate-200 focus:outline-none focus:border-[#e6513b] bg-white"
            >
              <option value="All">All Guests</option>
              <option value="2">2+ Guests</option>
              <option value="3">3+ Guests</option>
              <option value="4">4+ Guests</option>
            </select>
          </div>

          <div className="sm:col-span-2 lg:col-span-1">
            <button
              type="button"
              onClick={resetAllFilters}
              className="w-full h-10 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs flex items-center justify-center shadow transition-transform active:scale-95"
              title="Reset search"
            >
              Reset
            </button>
          </div>

        </div>
      </div>

      {/* Main Grid: Left Filters Sidebar + Right Properties List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Mobile Filter Button */}
        <div className="flex lg:hidden justify-between items-center mb-4">
          <span className="text-xs font-semibold text-slate-600">{filteredHotels.length} properties found</span>
          <button
            onClick={() => setShowMobileFilters(true)}
            className="flex items-center gap-2 bg-[#e6513b] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow min-h-[44px]"
          >
            <Filter className="w-4 h-4" />
            Filters
          </button>
        </div>

        {/* Mobile Filters Drawer */}
        {showMobileFilters && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div className="absolute inset-0 bg-black/50" onClick={() => setShowMobileFilters(false)} />
            <div className="relative ml-auto w-[min(20rem,90vw)] max-w-full h-full bg-white overflow-y-auto p-5 space-y-5 shadow-2xl">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                  <Filter className="w-4 h-4 text-[#e6513b]" />
                  Filters
                </span>
                <button
                  type="button"
                  onClick={() => setShowMobileFilters(false)}
                  aria-label="Close filters"
                  className="p-2 rounded-full hover:bg-slate-100 min-h-[44px] min-w-[44px] flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              {/* Price Range */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold text-slate-800">Price Range</label>
                  <span className="text-xs font-black text-[#e6513b] tabular-nums">Up to ₹{maxPrice.toLocaleString('en-IN')}</span>
                </div>
                <input type="range" min="1500" max="6000" step="100" value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))} className="w-full accent-[#e6513b]" />
              </div>
              {/* Rest Room */}
              <div className="border-t border-slate-100 pt-4">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2.5">Rest Room &amp; Bath</h4>
                <div className="space-y-2">{allRestRooms.map(rf => (<label key={rf} className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer py-1"><input type="checkbox" checked={selectedRestRooms.includes(rf)} onChange={() => toggleItem(setSelectedRestRooms, rf)} className="accent-[#e6513b] w-4 h-4" />{rf}</label>))}</div>
              </div>
              {/* Transport */}
              <div className="border-t border-slate-100 pt-4">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2.5">Transport</h4>
                <label className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer py-1"><input type="checkbox" checked={requireTransport} onChange={e => setRequireTransport(e.target.checked)} className="accent-[#e6513b] w-4 h-4" />Cab / Airport Pickup Available</label>
              </div>
              {/* Room Type */}
              <div className="border-t border-slate-100 pt-4">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2.5">Room Type</h4>
                <div className="space-y-2">{allRoomTypes.map(rt => (<label key={rt} className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer py-1"><input type="checkbox" checked={selectedRoomTypes.includes(rt)} onChange={() => toggleItem(setSelectedRoomTypes, rt)} className="accent-[#e6513b] w-4 h-4" />{rt}</label>))}</div>
              </div>
              {/* Experience */}
              <div className="border-t border-slate-100 pt-4">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2.5">Experience</h4>
                <div className="space-y-2">{allExperiences.map(exp => (<label key={exp} className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer py-1"><input type="checkbox" checked={selectedExperiences.includes(exp)} onChange={() => toggleItem(setSelectedExperiences, exp)} className="accent-[#e6513b] w-4 h-4" />{exp}</label>))}</div>
              </div>
              {/* Destinations */}
              <div className="border-t border-slate-100 pt-4">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2.5">Destinations</h4>
                <div className="space-y-2">{allDestinations.map(dest => (<label key={dest} className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer py-1"><input type="checkbox" checked={selectedDestinations.includes(dest)} onChange={() => toggleItem(setSelectedDestinations, dest)} className="accent-[#e6513b] w-4 h-4" />{dest}</label>))}</div>
              </div>
              <button type="button" onClick={() => { resetAllFilters(); setShowMobileFilters(false); }} className="w-full py-3 min-h-[44px] bg-slate-900 text-white text-xs font-bold rounded-xl mt-4">Reset All Filters</button>
              <button type="button" onClick={() => setShowMobileFilters(false)} className="w-full py-3 min-h-[44px] bg-[#e6513b] text-white text-xs font-bold rounded-xl">Apply Filters</button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* LEFT SIDEBAR — hidden on mobile, shown on lg+ */}
          <div className="hidden lg:block lg:col-span-3 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-6">

              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                  <Filter className="w-4 h-4 text-[#e6513b]" />
                  <span>Filters</span>
                </span>
                <button
                  onClick={resetAllFilters}
                  className="text-[11px] text-[#e6513b] font-semibold hover:underline"
                >
                  Reset All
                </button>
              </div>

              {/* Price Range Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold text-slate-800">Price Range</label>
                  <span className="text-xs font-black text-[#e6513b]">Up to ₹{maxPrice.toLocaleString('en-IN')}</span>
                </div>
                <input
                  type="range"
                  min="1500"
                  max="6000"
                  step="100"
                  value={maxPrice}
                  onChange={e => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#e6513b] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>₹1,500</span>
                  <span>₹6,000</span>
                </div>
              </div>

              {/* Rest Room & Washroom Amenities */}
              <div className="border-t border-slate-100 pt-4">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                  <Bath className="w-3.5 h-3.5 text-[#e6513b]" />
                  <span>Rest Room &amp; Bath</span>
                </h4>
                <div className="space-y-2">
                  {allRestRooms.map(rf => (
                    <label key={rf} className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer hover:text-slate-900">
                      <input
                        type="checkbox"
                        checked={selectedRestRooms.includes(rf)}
                        onChange={() => toggleItem(setSelectedRestRooms, rf)}
                        className="accent-[#e6513b] rounded cursor-pointer w-4 h-4"
                      />
                      <span>{rf}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Transport Option */}
              <div className="border-t border-slate-100 pt-4">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                  <Car className="w-3.5 h-3.5 text-[#e6513b]" />
                  <span>Transport</span>
                </h4>
                <label className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer hover:text-slate-900">
                  <input
                    type="checkbox"
                    checked={requireTransport}
                    onChange={e => setRequireTransport(e.target.checked)}
                    className="accent-[#e6513b] rounded cursor-pointer w-4 h-4"
                  />
                  <span>Cab / Airport Pickup Available</span>
                </label>
              </div>

              {/* Room Type Checkboxes */}
              <div className="border-t border-slate-100 pt-4">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2.5">Room Type</h4>
                <div className="space-y-2">
                  {allRoomTypes.map(rt => (
                    <label key={rt} className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer hover:text-slate-900">
                      <input
                        type="checkbox"
                        checked={selectedRoomTypes.includes(rt)}
                        onChange={() => toggleItem(setSelectedRoomTypes, rt)}
                        className="accent-[#e6513b] rounded cursor-pointer w-4 h-4"
                      />
                      <span>{rt}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Experience Checkboxes */}
              <div className="border-t border-slate-100 pt-4">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2.5">Experience</h4>
                <div className="space-y-2">
                  {allExperiences.map(exp => (
                    <label key={exp} className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer hover:text-slate-900">
                      <input
                        type="checkbox"
                        checked={selectedExperiences.includes(exp)}
                        onChange={() => toggleItem(setSelectedExperiences, exp)}
                        className="accent-[#e6513b] rounded cursor-pointer w-4 h-4"
                      />
                      <span>{exp}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Destinations Checkboxes */}
              <div className="border-t border-slate-100 pt-4">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2.5">Destinations</h4>
                <div className="space-y-2">
                  {allDestinations.map(dest => (
                    <label key={dest} className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer hover:text-slate-900">
                      <input
                        type="checkbox"
                        checked={selectedDestinations.includes(dest)}
                        onChange={() => toggleItem(setSelectedDestinations, dest)}
                        className="accent-[#e6513b] rounded cursor-pointer w-4 h-4"
                      />
                      <span>{dest}</span>
                    </label>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT PROPERTY LISTINGS */}
          <div className="lg:col-span-9 space-y-6 min-w-0">

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span>Showing <strong className="text-slate-900">{filteredHotels.length}</strong> verified properties</span>
              <div className="flex items-center gap-2">
                <span>Sort by:</span>
                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value)}
                  className="bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700 cursor-pointer"
                >
                  <option value="recommended">Recommended</option>
                  <option value="low-to-high">Price: Low to High</option>
                  <option value="high-to-low">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>

            {filteredHotels.length > 0 ? (
              <div className="space-y-6">
                {filteredHotels.map(hotel => (
                  <div
                    key={hotel.id}
                    className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden grid grid-cols-1 md:grid-cols-12"
                  >
                    {/* Hotel Image with Badges */}
                    <div
                      className="md:col-span-5 h-56 sm:h-64 md:h-auto relative overflow-hidden cursor-pointer group"
                      onClick={() => setSelectedHotel(hotel)}
                    >
                      <img
                        src={hotel.mainImage}
                        alt={hotel.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 max-w-[85%]">
                        <span className="text-[11px] font-bold bg-[#e6513b] text-white px-2.5 py-1 rounded-full shadow">
                          {hotel.category}
                        </span>
                        <span className="text-[11px] font-bold bg-slate-900/80 text-white px-2.5 py-1 rounded-full shadow">
                          {hotel.state}
                        </span>
                      </div>
                      <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-white px-2.5 py-1 rounded-md text-[11px] flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" />
                        <span>Up to {hotel.guests} Guests</span>
                      </div>
                    </div>

                    {/* Hotel Info & Amenities */}
                    <div className="md:col-span-7 p-4 sm:p-6 flex flex-col justify-between min-w-0">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="flex items-center gap-1 text-xs text-[#e6513b] font-bold">
                              <Star className="w-3.5 h-3.5 fill-[#e6513b]" />
                              <span>{hotel.rating}</span>
                              <span className="text-slate-400 font-normal">({hotel.reviewsCount} reviews)</span>
                            </div>
                            <h3
                              onClick={() => setSelectedHotel(hotel)}
                              className="text-lg sm:text-xl font-black text-slate-900 hover:text-[#e6513b] cursor-pointer transition-colors leading-snug mt-1"
                            >
                              {hotel.name}
                            </h3>
                            <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">{hotel.subName}</p>
                          </div>
                        </div>

                        {/* Room type + Restroom + Transport chips */}
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {hotel.roomTypes?.map((rt, i) => (
                            <span key={i} className="text-[10px] bg-red-50 text-[#e6513b] font-bold px-2 py-0.5 rounded border border-red-100">
                              {rt}
                            </span>
                          ))}
                          {hotel.transportOptions?.some(t => t.price > 0) && (
                            <span className="text-[10px] bg-sky-50 text-sky-700 font-bold px-2 py-0.5 rounded border border-sky-100 flex items-center gap-1">
                              <Car className="w-3 h-3" /> Cab Pickup
                            </span>
                          )}
                        </div>

                        {/* Amenities Grid */}
                        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                          {hotel.amenities.slice(0, 4).map((a, i) => (
                            <div key={i} className="flex items-center gap-1.5 min-w-0">
                              <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                              <span className="truncate">{a}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Pricing and Action Buttons */}
                      <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="tabular-nums">
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-2xl font-black text-slate-900">₹{hotel.price.toLocaleString('en-IN')}</span>
                            <span className="text-xs text-slate-400 line-through">₹{hotel.originalPrice.toLocaleString('en-IN')}</span>
                          </div>
                          <p className="text-[10px] text-slate-400">+ ₹{hotel.taxes} taxes &amp; fees / Per Night</p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedHotel(hotel)}
                            className="flex-1 sm:flex-initial px-3.5 py-2.5 min-h-[42px] border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-xl transition-colors whitespace-nowrap"
                          >
                            VIEW DETAILS
                          </button>
                          <button
                            type="button"
                            onClick={() => setSelectedHotel(hotel)}
                            className="flex-1 sm:flex-initial px-5 py-2.5 min-h-[42px] bg-[#e6513b] hover:bg-[#c9402c] text-white font-bold text-xs rounded-xl shadow-md transition-all active:scale-95 whitespace-nowrap"
                          >
                            BOOK NOW
                          </button>
                        </div>
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
                <div className="w-24 h-24 mx-auto mb-4 bg-amber-50 rounded-full flex items-center justify-center text-3xl font-bold text-[#e6513b]">
                  Oops!
                </div>
                <h3 className="text-xl font-black text-slate-800">Oops! No hotels available.</h3>
                <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                  Try changing your price range slider or unchecking some room/restroom filters to find available properties.
                </p>
                <button
                  onClick={resetAllFilters}
                  className="mt-4 px-5 py-2 bg-[#e6513b] text-white font-bold text-xs rounded-xl"
                >
                  Clear Filters
                </button>
              </div>
            )}

          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedHotel && (
        <HotelDetailModal
          hotel={selectedHotel}
          onClose={() => setSelectedHotel(null)}
        />
      )}

    </div>
  );
}
