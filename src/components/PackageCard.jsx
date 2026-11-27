import React, { useState } from 'react';
import { Star, MapPin, Clock, Calendar, CheckCircle2, Heart, ArrowUpRight, ShieldCheck, Flame, Compass } from 'lucide-react';

export default function PackageCard({ tour, onSelect, onBookNow }) {
  const [isWishlisted, setIsWishlisted] = useState(false);

  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1">
      
      {/* Image Container with Floating Badges */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <img
          src={tour.image}
          alt={tour.title}
          className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
          loading="lazy"
        />

        {/* Top Floating Glass Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-2">
            <span className="pointer-events-auto bg-slate-900/80 backdrop-blur-md text-white text-[11px] font-semibold tracking-wide px-3 py-1 rounded-full shadow-md">
              {tour.badge}
            </span>
            <span className={`pointer-events-auto text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-md backdrop-blur-md ${
              tour.state === 'Himachal Pradesh'
                ? 'bg-sky-500/90 text-white'
                : 'bg-emerald-600/90 text-white'
            }`}>
              {tour.state}
            </span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsWishlisted(!isWishlisted);
            }}
            aria-label="Save to wishlist"
            className="pointer-events-auto w-8 h-8 rounded-full bg-white/80 hover:bg-white text-slate-700 backdrop-blur-md flex items-center justify-center transition-all shadow active:scale-90"
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-slate-700'}`} />
          </button>
        </div>

        {/* Floating Glassmorphic Bottom Bar (Like reference style) */}
        <div className="absolute bottom-3 left-3 right-3 bg-slate-950/70 backdrop-blur-md rounded-2xl p-2.5 px-3 flex items-center justify-between text-white border border-white/10 shadow-lg">
          <div className="flex items-center gap-1.5 text-xs">
            <MapPin className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            <span className="truncate max-w-[140px] sm:max-w-[180px] font-medium text-slate-200">
              {tour.location}
            </span>
          </div>

          <div className="flex items-center gap-1 text-xs">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 shrink-0" />
            <span className="font-bold">{tour.rating}</span>
            <span className="text-[10px] text-slate-300">({tour.reviewsCount})</span>
          </div>
        </div>
      </div>

      {/* Tour Content Details */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Duration & Difficulty */}
          <div className="flex items-center gap-3 text-xs text-slate-500 mb-2">
            <span className="flex items-center gap-1 font-medium text-slate-700">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              {tour.duration}
            </span>
            <span>•</span>
            <span className="text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md text-[11px] font-medium">
              {tour.difficulty}
            </span>
          </div>

          {/* Title */}
          <h3 
            onClick={() => onSelect(tour)}
            className="font-bold text-slate-900 text-lg leading-snug hover:text-sky-700 cursor-pointer transition-colors line-clamp-2"
          >
            {tour.title}
          </h3>

          <p className="mt-1.5 text-xs text-slate-500 line-clamp-2 leading-relaxed">
            {tour.tagline}
          </p>

          {/* Key Highlights Pill Tags */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {tour.highlights.slice(0, 2).map((highlight, index) => (
              <span 
                key={index} 
                className="text-[11px] bg-slate-50 text-slate-700 border border-slate-200/60 px-2.5 py-1 rounded-lg truncate max-w-full"
              >
                ✓ {highlight}
              </span>
            ))}
          </div>
        </div>

        {/* Pricing and Action Footer */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xs text-slate-400">From</span>
              <span className="text-xl font-extrabold text-slate-950">₹{tour.price.toLocaleString('en-IN')}</span>
              <span className="text-xs text-slate-400 line-through">₹{tour.originalPrice.toLocaleString('en-IN')}</span>
            </div>
            <p className="text-[10px] text-emerald-600 font-medium">Per Person • All Incl.</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onSelect(tour)}
              className="text-xs font-semibold text-slate-700 hover:text-slate-950 px-3 py-2 rounded-xl hover:bg-slate-100 transition-colors"
            >
              Details
            </button>
            <button
              onClick={() => onBookNow(tour)}
              className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-sm hover:shadow active:scale-95 transition-all"
            >
              <span>Book</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
