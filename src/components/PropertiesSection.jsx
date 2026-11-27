import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, Users, Bath, Car, ChevronRight } from 'lucide-react';
import { DETAILED_HOTELS } from '../data/detailedData';
import HotelDetailModal from './HotelDetailModal';

export default function PropertiesSection({ filterState = 'All' }) {
  const [selectedHotel, setSelectedHotel] = useState(null);

  const filtered = DETAILED_HOTELS.filter((h) => {
    if (filterState !== 'All' && h.state !== filterState) return false;
    return true;
  });

  return (
    <section id="hotels-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-bold tracking-widest text-[#e6513b] uppercase">Featured Stays</span>
          <h2 className="mt-1 text-2xl sm:text-3xl font-black text-slate-900">Top Hotels, Resorts &amp; Camps</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Handpicked &amp; verified — with restroom details, transport options &amp; real photos
          </p>
        </div>
        <Link
          to="/hotels"
          className="hidden md:flex items-center gap-1.5 text-sm font-semibold text-[#e6513b] hover:underline shrink-0"
        >
          <span>View All</span>
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {filtered.slice(0, 6).map((hotel) => {
          const saving = Math.round(((hotel.originalPrice - hotel.price) / hotel.originalPrice) * 100);
          return (
            <div
              key={hotel.id}
              className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col min-w-0"
            >
              {/* Image */}
              <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-100">
                <img
                  src={hotel.mainImage}
                  alt={hotel.name}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 max-w-[70%]">
                  <span className="text-[11px] font-bold bg-[#e6513b] text-white px-2.5 py-1 rounded-full shadow">
                    {hotel.category}
                  </span>
                  {saving > 0 && (
                    <span className="text-[11px] font-bold bg-emerald-600 text-white px-2.5 py-1 rounded-full shadow">
                      {saving}% OFF
                    </span>
                  )}
                </div>
                {/* Rating */}
                <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/60 backdrop-blur-sm text-white px-2.5 py-1 rounded-full text-xs font-bold tabular-nums">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  {hotel.rating}
                </div>
                {/* State Tag */}
                <div className="absolute bottom-3 left-3">
                  <span className="text-[11px] font-semibold bg-black/60 backdrop-blur-sm text-white px-2.5 py-1 rounded-full">
                    {hotel.state}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="p-4 flex-1 flex flex-col justify-between gap-3 min-w-0">
                <div className="min-w-0">
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base leading-snug line-clamp-2">{hotel.name}</h3>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1 min-w-0">
                    <MapPin className="w-3.5 h-3.5 text-[#e6513b] shrink-0" />
                    <span className="truncate">{hotel.location}</span>
                  </div>
                  <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3 shrink-0" /> Up to {hotel.guests} guests
                    </span>
                  </div>
                </div>

                {/* Restroom + Transport Highlights */}
                <div className="space-y-1 min-w-0">
                  {hotel.restRoomFeatures.slice(0, 2).map((f) => (
                    <div key={f} className="flex items-center gap-1.5 text-[11px] text-slate-600 min-w-0">
                      <Bath className="w-3 h-3 text-blue-400 shrink-0" />
                      <span className="truncate">{f}</span>
                    </div>
                  ))}
                  {hotel.transportOptions.length > 1 && (
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-600 min-w-0">
                      <Car className="w-3 h-3 text-emerald-500 shrink-0" />
                      <span className="truncate">{hotel.transportOptions[1].label}</span>
                    </div>
                  )}
                </div>

                {/* Price + Book */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-1.5 tabular-nums">
                      <span className="text-lg sm:text-xl font-black text-slate-900">₹{hotel.price.toLocaleString('en-IN')}</span>
                      <span className="text-xs text-slate-400 line-through">₹{hotel.originalPrice.toLocaleString('en-IN')}</span>
                    </div>
                    <span className="text-[11px] text-slate-400 block">per night + ₹{hotel.taxes} taxes</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedHotel(hotel)}
                    className="min-h-[40px] px-4 py-2 bg-[#e6513b] hover:bg-[#c9402c] text-white text-xs font-bold rounded-xl transition-colors shadow whitespace-nowrap shrink-0"
                  >
                    View &amp; Book
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile "View All" */}
      <div className="mt-8 text-center md:hidden">
        <Link
          to="/hotels"
          className="inline-flex items-center justify-center gap-2 min-h-[44px] text-sm font-semibold text-[#e6513b] border border-[#e6513b] px-6 py-2.5 rounded-full hover:bg-[#e6513b] hover:text-white transition-colors"
        >
          View All Properties
        </Link>
      </div>

      {/* Detail Modal */}
      {selectedHotel && (
        <HotelDetailModal
          hotel={selectedHotel}
          onClose={() => setSelectedHotel(null)}
        />
      )}
    </section>
  );
}
