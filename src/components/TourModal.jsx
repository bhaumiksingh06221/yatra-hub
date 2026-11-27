import React, { useState } from 'react';
import { 
  X, Star, MapPin, Clock, Calendar, CheckCircle2, ShieldCheck, 
  Users, Share2, Heart, Award, ArrowRight, Phone, MessageSquare
} from 'lucide-react';

export default function TourModal({ tour, onClose, onBookNow }) {
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'itinerary' | 'inclusions'
  const [selectedImage, setSelectedImage] = useState(tour.image);
  const [copied, setCopied] = useState(false);

  if (!tour) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-start sm:items-center justify-center p-2 sm:p-6 animate-in fade-in duration-200">
      
      <div className="bg-white w-full max-w-4xl rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-slate-100 flex flex-col max-h-[94dvh] my-auto">
        
        {/* Modal Header Bar */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between gap-2 bg-slate-50/70 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-900 text-white shrink-0">
              {tour.state}
            </span>
            <span className="text-xs text-slate-500 font-medium hidden sm:inline truncate">
              Circuit: {tour.location}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {copied && (
              <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-md">
                Link copied!
              </span>
            )}
            <button
              type="button"
              onClick={() => {
                if (navigator.share) {
                  navigator.share({ title: tour.title, url: window.location.href }).catch(() => {});
                } else {
                  navigator.clipboard?.writeText(window.location.href).catch(() => {});
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }
              }}
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full hover:bg-slate-200/70 text-slate-600 transition-colors"
              title="Share Tour"
              aria-label="Share Tour"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full hover:bg-slate-200/70 text-slate-600 transition-colors"
              title="Close modal"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-6">
          
          {/* Main Visual Gallery Hero */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
            <div className="lg:col-span-8 rounded-2xl overflow-hidden aspect-[16/10] bg-slate-900 relative">
              <img
                src={selectedImage}
                alt={tour.title}
                className="w-full h-full object-cover transition-all duration-500"
              />
              <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-xl text-white text-xs flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-sky-400" />
                <span>{tour.location}</span>
              </div>
            </div>

            {/* Thumbnail switcher */}
            <div className="lg:col-span-4 flex lg:flex-col gap-2 overflow-x-auto">
              {tour.gallery?.map((imgUrl, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSelectedImage(imgUrl)}
                  className={`relative rounded-xl overflow-hidden aspect-video lg:aspect-auto lg:h-24 w-28 lg:w-full border-2 transition-all shrink-0 ${
                    selectedImage === imgUrl ? 'border-sky-600 ring-2 ring-sky-300' : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <img src={imgUrl} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Title & Metadata */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-xs font-semibold text-sky-800 bg-sky-50 px-2.5 py-1 rounded-md">
                {tour.category}
              </span>
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {tour.duration}
              </span>
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> Best time: {tour.bestSeason}
              </span>
              <div className="ml-auto flex items-center gap-1 text-xs bg-amber-50 text-amber-900 px-2 py-0.5 rounded font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                <span>{tour.rating}</span>
                <span className="font-normal text-slate-500">({tour.reviewsCount} reviews)</span>
              </div>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {tour.title}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {tour.tagline}
            </p>
          </div>

          {/* Quick Tabs: Overview / Day-wise Itinerary / Inclusions */}
          <div className="border-b border-slate-200 overflow-x-auto no-scrollbar">
            <div className="flex gap-4 sm:gap-6 text-xs sm:text-sm font-semibold min-w-max">
              <button
                type="button"
                onClick={() => setActiveTab('overview')}
                className={`pb-3 whitespace-nowrap shrink-0 transition-colors ${
                  activeTab === 'overview'
                    ? 'border-b-2 border-slate-900 text-slate-900'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Tour Highlights
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('itinerary')}
                className={`pb-3 whitespace-nowrap shrink-0 transition-colors ${
                  activeTab === 'itinerary'
                    ? 'border-b-2 border-slate-900 text-slate-900'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Day-wise Itinerary ({tour.itinerary?.length} Days)
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('inclusions')}
                className={`pb-3 whitespace-nowrap shrink-0 transition-colors ${
                  activeTab === 'inclusions'
                    ? 'border-b-2 border-slate-900 text-slate-900'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Inclusions & Stays
              </button>
            </div>
          </div>

          {/* Tab Content */}
          {activeTab === 'overview' && (
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Key Experiences Covered</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {tour.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-xs font-medium text-slate-700 leading-snug">{item}</span>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-100 flex items-start gap-3 mt-4">
                <ShieldCheck className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
                <div className="text-xs text-sky-950 space-y-1">
                  <p className="font-semibold">Local Operator Advantage:</p>
                  <p className="text-sky-800">
                    Direct Himachal & Uttarakhand local operations team. No middle agents. High altitude oxygen cylinders, verified drivers with snow chains, and authentic regional home-cooked meals included.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'itinerary' && (
            <div className="space-y-4">
              {tour.itinerary?.map((step) => (
                <div key={step.day} className="flex gap-4 group">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-slate-900 text-white font-bold text-xs flex items-center justify-center shrink-0">
                      D{step.day}
                    </div>
                    <div className="w-0.5 h-full bg-slate-200 group-last:hidden mt-1"></div>
                  </div>
                  <div className="pb-5">
                    <h4 className="text-sm font-bold text-slate-900">{step.title}</h4>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'inclusions' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {tour.inclusions?.map((inc, i) => (
                  <div key={i} className="flex items-center gap-2 p-3 bg-emerald-50/60 rounded-xl border border-emerald-100 text-xs font-medium text-emerald-950">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{inc}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 text-xs text-slate-500">
                <p className="font-semibold text-slate-700">What’s not included:</p>
                <p>Personal expenses, adventure activity tickets (paragliding/river rafting unless stated), and lunch during transit.</p>
              </div>
            </div>
          )}

        </div>

        {/* Modal Sticky Footer Action Bar */}
        <div className="p-4 sm:p-5 border-t border-slate-100 bg-white flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-baseline gap-2 w-full sm:w-auto justify-between sm:justify-start">
            <div>
              <span className="text-xs text-slate-400">Total Price</span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-slate-950">₹{tour.price.toLocaleString('en-IN')}</span>
                <span className="text-xs text-slate-400 line-through">₹{tour.originalPrice.toLocaleString('en-IN')}</span>
              </div>
            </div>
            <span className="text-[11px] text-emerald-600 font-semibold bg-emerald-50 px-2 py-1 rounded">
              Save ₹{(tour.originalPrice - tour.price).toLocaleString('en-IN')}
            </span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <a
              href="https://wa.me/919876543210?text=Hi%2C%20I%20want%20to%20know%20more%20about%20the%20Himachal%20and%20Uttarakhand%20packages"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-3 rounded-2xl border border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              <span>WhatsApp Us</span>
            </a>

            <button
              onClick={() => {
                onClose();
                onBookNow(tour);
              }}
              className="flex-1 sm:flex-none px-6 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              <span>Book This Package</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
