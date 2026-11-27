import React from 'react';
import { Link } from 'react-router-dom';
import { THEMES_DATA, DESTINATIONS_LIST, PHOTO_GALLERY, VIDEO_GALLERY, TOUR_OPERATORS } from '../data/travelData';
import { MapPin, Phone, Mail, Play, ChevronRight } from 'lucide-react';

export function ThemesSection() {
  return (
    <section className="bg-slate-50 py-12 sm:py-16" id="themes-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-10">
          <span className="text-xs font-bold tracking-widest text-[#e6513b] uppercase">Explore by Interest</span>
          <h2 className="mt-1 text-2xl sm:text-3xl font-black text-slate-900">Tour Themes</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">Find the perfect style of travel across the Himalayas</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {THEMES_DATA.map(theme => (
            <Link
              key={theme.id}
              to={`/hotels?q=${encodeURIComponent(theme.title === 'Fairs & Festivals' ? '' : '')}`}
              className="group relative rounded-2xl overflow-hidden aspect-[3/4] cursor-pointer block bg-slate-900"
            >
              <img
                src={theme.image}
                alt={theme.title}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-2.5 sm:p-3 text-white">
                <h4 className="font-black text-xs sm:text-sm leading-snug">{theme.title}</h4>
                <p className="text-[10px] sm:text-[11px] text-white/80 mt-0.5 leading-snug line-clamp-2">{theme.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DestinationsSection() {
  return (
    <section className="py-12 sm:py-16" id="destinations-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <span className="text-xs font-bold tracking-widest text-[#e6513b] uppercase">Where to Go</span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-black text-slate-900">Popular Destinations</h2>
          </div>
          <Link to="/destinations" className="hidden md:flex items-center gap-1 text-sm font-semibold text-[#e6513b] hover:underline shrink-0">
            All Destinations <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
          {DESTINATIONS_LIST.slice(0, 10).map(dest => (
            <Link
              key={dest.id}
              to={`/hotels?state=${encodeURIComponent(dest.state)}&q=${encodeURIComponent(dest.name.split(' ')[0])}`}
              className="group relative rounded-xl overflow-hidden aspect-[4/5] cursor-pointer block bg-slate-900"
            >
              <img
                src={dest.image}
                alt={dest.name}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-2.5 sm:p-3 text-white">
                <div className="flex items-center gap-1 text-[10px] sm:text-[11px] text-white/80">
                  <MapPin className="w-3 h-3 shrink-0" />
                  <span className="truncate">{dest.state}</span>
                </div>
                <h4 className="font-black text-xs sm:text-sm mt-0.5 leading-snug">{dest.name}</h4>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-6 text-center md:hidden">
          <Link
            to="/destinations"
            className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[#e6513b] border border-[#e6513b] px-5 py-2 rounded-full hover:bg-[#e6513b] hover:text-white transition-colors"
          >
            All Destinations <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function PhotoGallerySection() {
  return (
    <section className="bg-slate-50 py-12 sm:py-16" id="photo-gallery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-10">
          <span className="text-xs font-bold tracking-widest text-[#e6513b] uppercase">Visual Journey</span>
          <h2 className="mt-1 text-2xl sm:text-3xl font-black text-slate-900">Photo Gallery</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
          {PHOTO_GALLERY.map((p, i) => (
            <div key={i} className="group relative rounded-2xl overflow-hidden aspect-[4/3] cursor-pointer bg-slate-900">
              <img
                src={p.image}
                alt={p.title}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent sm:bg-black/35 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity flex items-end sm:items-center justify-center p-2.5 sm:p-4">
                <span className="text-white font-semibold text-[11px] sm:text-sm bg-black/55 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-center truncate max-w-full">
                  {p.title}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function VideoGallerySection() {
  return (
    <section className="py-12 sm:py-16" id="video-gallery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-10">
          <span className="text-xs font-bold tracking-widest text-[#e6513b] uppercase">Watch &amp; Explore</span>
          <h2 className="mt-1 text-2xl sm:text-3xl font-black text-slate-900">Video Gallery</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {VIDEO_GALLERY.map((v, i) => (
            <Link
              key={i}
              to="/destinations"
              className="group relative rounded-2xl overflow-hidden aspect-video cursor-pointer block bg-slate-900"
            >
              <img
                src={v.image}
                alt={v.title}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/20 flex items-center justify-center">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/90 group-hover:bg-[#e6513b] transition-colors flex items-center justify-center shadow-lg">
                  <Play className="w-5 h-5 sm:w-6 sm:h-6 text-[#e6513b] group-hover:text-white ml-0.5" />
                </div>
              </div>
              <div className="absolute bottom-3 left-3 right-3">
                <p className="text-white font-semibold text-xs sm:text-sm drop-shadow line-clamp-2">{v.title}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TourOperatorsSection() {
  return (
    <section className="bg-slate-50 py-12 sm:py-16" id="tour-operators">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-10">
          <span className="text-xs font-bold tracking-widest text-[#e6513b] uppercase">Government Registered</span>
          <h2 className="mt-1 text-2xl sm:text-3xl font-black text-slate-900">Tour &amp; Travel Operators</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">Verified local partners across Himachal Pradesh &amp; Uttarakhand</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {TOUR_OPERATORS.map(op => (
            <div key={op.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow p-4 sm:p-5 flex flex-col gap-3 min-w-0">
              <div className="min-w-0">
                <h4 className="font-black text-sm text-slate-900 break-words">{op.name}</h4>
                <div className="flex items-start gap-1.5 mt-2 text-xs text-slate-500">
                  <MapPin className="w-3.5 h-3.5 text-[#e6513b] shrink-0 mt-0.5" />
                  <span className="break-words">{op.address}</span>
                </div>
              </div>
              <div className="flex flex-col gap-1.5 text-xs text-slate-600 border-t border-slate-100 pt-3 min-w-0">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#e6513b] shrink-0" />
                  <a href={`tel:+91${op.phone}`} className="hover:text-[#e6513b] transition-colors">{op.phone}</a>
                </div>
                <div className="flex items-center gap-2 min-w-0">
                  <Mail className="w-3.5 h-3.5 text-[#e6513b] shrink-0" />
                  <a href={`mailto:${op.email}`} className="hover:text-[#e6513b] transition-colors break-all">{op.email}</a>
                </div>
              </div>
              <a
                href={`https://wa.me/91${op.phone}?text=Hello%20I%20want%20to%20enquire%20about%20your%20Himachal%20Uttarakhand%20tours`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto w-full min-h-[42px] flex items-center justify-center py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl text-center transition-colors"
              >
                WhatsApp Enquiry
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
