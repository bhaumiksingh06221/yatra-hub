import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, ChevronRight, X } from 'lucide-react';
import { FESTIVALS_DATA } from '../data/detailedData';
import Login from './Login';

const UPCOMING = [
  { month: 'FEB', year: '2027', name: 'Losar Snow Festival', place: 'Kaza, Spiti, HP' },
  { month: 'MAR', year: '2027', name: 'Ganga Mahotsav', place: 'Rishikesh, UK' },
  { month: 'APR', year: '2027', name: 'Himachal Day Celebrations', place: 'Shimla, HP' },
  { month: 'JUN', year: '2027', name: 'Minjar Fair', place: 'Chamba, HP' },
  { month: 'AUG', year: '2027', name: 'Phool Dei Harvest Festival', place: 'Pithoragarh, UK' },
  { month: 'OCT', year: '2026', name: 'International Kullu Dussehra', place: 'Kullu, HP' },
];

const TIPS = [
  { title: 'Book Stays Early', desc: 'Festival seasons see 300% demand surge. Reserve hotels 4–6 weeks prior.' },
  { title: 'Local Transport', desc: 'Book private cabs from our Transport page — HRTC buses fill fast during festivals.' },
  { title: 'Weather Layering', desc: 'Mountain evenings drop to 5°C even in October. Carry woolens regardless of daytime warmth.' },
  { title: 'Photography Permits', desc: 'Some monasteries require a ₹100–500 camera permit. Keep small change handy.' },
];

export default function Festivals() {
  const [loginOpen, setLoginOpen] = useState(false);
  const [selectedFestival, setSelectedFestival] = useState(null);

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-[#8B1A2A] text-white py-14 sm:py-20">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-10 left-20 w-72 sm:w-96 h-72 sm:h-96 bg-[#e6513b] rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-10 w-64 sm:w-80 h-64 sm:h-80 bg-orange-400 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold tracking-widest text-[#e6513b] uppercase">Events &amp; Culture</span>
          <h1 className="text-3xl sm:text-5xl font-black mt-2 leading-tight">
            Festivals &amp; Events
          </h1>
          <p className="text-slate-300 mt-3 max-w-2xl text-xs sm:text-sm leading-relaxed">
            Experience the living culture of Himachal Pradesh &amp; Uttarakhand through royal Dussehra processions,
            Tibetan monastery dances, Ganga Maha Aarti, and Himalayan harvest fairs.
          </p>
        </div>
      </div>

      {/* Featured Festivals */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="mb-8 sm:mb-10">
          <span className="text-xs font-bold tracking-widest text-[#e6513b] uppercase">Signature Events</span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">Must-Experience Festivals</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">Curated cultural events that define Himalayan heritage</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {FESTIVALS_DATA.map((f) => (
            <div
              key={f.id}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group"
            >
              {/* Banner */}
              <div className="relative h-52 sm:h-56 overflow-hidden">
                <img
                  src={f.banner}
                  alt={f.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-1.5 text-xs text-orange-300 mb-1">
                    <Calendar className="w-3.5 h-3.5 shrink-0" />
                    <span className="font-semibold">{f.date}</span>
                  </div>
                  <h3 className="text-white font-black text-lg leading-snug">{f.title}</h3>
                </div>
              </div>

              {/* Body */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col gap-4">
                <p className="text-sm text-slate-600 leading-relaxed">{f.desc}</p>
                <div className="mt-auto flex flex-wrap gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => setLoginOpen(true)}
                    className="flex-1 min-h-[44px] py-2.5 px-3 bg-[#e6513b] hover:bg-[#c9402c] text-white text-xs font-bold rounded-xl transition-colors shadow"
                  >
                    Book Festival Package
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedFestival(f)}
                    className="px-4 py-2.5 min-h-[44px] border border-slate-200 text-slate-700 text-xs font-semibold rounded-xl hover:border-[#e6513b] hover:text-[#e6513b] transition-colors"
                  >
                    Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming Events Calendar */}
      <div className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 sm:mb-10">
            <span className="text-xs font-bold tracking-widest text-[#e6513b] uppercase">Coming Soon</span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">Upcoming Events Calendar</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {UPCOMING.map((ev, i) => (
              <div
                key={i}
                className="flex items-center gap-4 p-4 sm:p-5 rounded-2xl border border-slate-100 hover:border-[#e6513b]/30 hover:shadow-md transition-all bg-slate-50"
              >
                {/* Month Badge */}
                <div className="w-16 h-16 rounded-xl bg-[#e6513b] text-white flex flex-col items-center justify-center shrink-0 shadow">
                  <span className="text-xs font-bold">{ev.month}</span>
                  <span className="text-lg font-black leading-none">{ev.year.slice(2)}</span>
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-slate-900 text-sm leading-snug">{ev.name}</h3>
                  <div className="flex items-center gap-1 mt-1 text-xs text-slate-500">
                    <MapPin className="w-3 h-3 text-[#e6513b] shrink-0" />
                    <span className="truncate">{ev.place}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Festival Travel Tips */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="mb-8 sm:mb-10 text-center">
          <span className="text-xs font-bold tracking-widest text-[#e6513b] uppercase">Travel Smart</span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">Festival Travel Tips</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {TIPS.map((tip, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-100 shadow-sm hover:shadow-md transition-all">
              <div className="w-10 h-10 rounded-xl bg-[#e6513b]/10 text-[#e6513b] flex items-center justify-center font-black text-lg mb-4">
                {i + 1}
              </div>
              <h3 className="font-bold text-slate-900 text-sm mb-2">{tip.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{tip.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Banner */}
      <div className="bg-gradient-to-r from-[#e6513b] to-orange-500 py-12 sm:py-14">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-2xl sm:text-3xl font-black">Plan Your Festival Trip Today</h2>
          <p className="mt-3 text-white/80 text-xs sm:text-sm">Our experts curate complete festival packages — stays, transport, and local guide.</p>
          <div className="mt-6 sm:mt-8 flex flex-wrap justify-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => setLoginOpen(true)}
              className="bg-white text-[#e6513b] font-bold px-6 sm:px-8 py-3 min-h-[44px] rounded-xl hover:bg-slate-100 transition-colors shadow text-sm"
            >
              Book a Festival Package
            </button>
            <Link
              to="/hotels"
              className="border border-white/40 text-white font-bold px-6 sm:px-8 py-3 min-h-[44px] rounded-xl hover:bg-white/15 transition-colors text-sm flex items-center gap-2"
            >
              Browse Nearby Hotels <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Festival Details Modal */}
      {selectedFestival && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-xs flex items-start sm:items-center justify-center p-3 sm:p-4"
          onClick={() => setSelectedFestival(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden my-auto max-h-[94dvh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-48 sm:h-56 shrink-0">
              <img
                src={selectedFestival.banner}
                alt={selectedFestival.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedFestival(null)}
                aria-label="Close festival details"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/60 text-white hover:bg-black/80 flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 sm:p-6 space-y-4 overflow-y-auto">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#e6513b] mb-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{selectedFestival.date}</span>
                </div>
                <h3 className="text-xl font-black text-slate-900">{selectedFestival.title}</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{selectedFestival.desc}</p>
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/70 text-xs text-slate-600 space-y-1.5">
                <div><strong>Package Inclusions:</strong> Verified Heritage Stay, Guided Festival Access &amp; Private Hill Transfer</div>
                <div><strong>Advisory:</strong> Reserve stays 4–6 weeks prior to avoid peak season waitlists.</div>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedFestival(null);
                    setLoginOpen(true);
                  }}
                  className="flex-1 min-h-[44px] py-2.5 px-4 bg-[#e6513b] hover:bg-[#c9402c] text-white text-xs font-bold rounded-xl shadow"
                >
                  Book Festival Package
                </button>
                <Link
                  to="/hotels"
                  onClick={() => setSelectedFestival(null)}
                  className="min-h-[44px] py-2.5 px-4 border border-slate-200 text-slate-700 hover:border-[#e6513b] hover:text-[#e6513b] text-xs font-bold rounded-xl flex items-center justify-center"
                >
                  Nearby Stays
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {loginOpen && <Login onClose={() => setLoginOpen(false)} />}
    </div>
  );
}
