import React, { useState } from 'react';
import { 
  Sparkles, CheckCircle2, Star, Shield, Award, MapPin, 
  HelpCircle, ChevronDown, ChevronUp, Compass, PhoneCall, 
  Clock, ArrowRight, MessageSquare 
} from 'lucide-react';
import { POPULAR_DESTINATIONS, TESTIMONIALS, FAQ_DATA } from '../data/travelData';

export default function FeaturedSections({ onSelectDestination, onOpenBookModal }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="space-y-20 py-8">
      
      {/* 1. Popular Destinations Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 bg-sky-50 px-3 py-1 rounded-full uppercase tracking-wider mb-2">
              <Compass className="w-3.5 h-3.5" />
              <span>Iconic Himalayan Regions</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Popular Destinations in Himachal & Uttarakhand
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Hand-curated journeys with private vehicle pickups from Delhi & Chandigarh
            </p>
          </div>

          <div className="text-xs text-slate-400 font-medium">
            <span>Showing top 6 trending mountain hubs</span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {POPULAR_DESTINATIONS.map((dest, i) => (
            <div
              key={i}
              onClick={() => onSelectDestination(dest.state)}
              className="group relative rounded-2xl overflow-hidden aspect-[3/4] cursor-pointer shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 bg-slate-900"
            >
              <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out opacity-85 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
              
              <div className="absolute top-2.5 right-2.5">
                <span className="text-[10px] font-semibold bg-white/20 backdrop-blur-md text-white px-2 py-0.5 rounded-full border border-white/20">
                  {dest.state}
                </span>
              </div>

              <div className="absolute bottom-3 left-3 right-3 text-white">
                <p className="text-[11px] text-sky-300 font-medium">{dest.tag}</p>
                <h4 className="text-sm font-bold text-white group-hover:text-sky-200 transition-colors">
                  {dest.name}
                </h4>
                <div className="mt-1 flex items-center justify-between text-[11px] text-slate-300 pt-1 border-t border-white/10">
                  <span>{dest.toursCount} Tours</span>
                  <span className="font-semibold text-white">{dest.avgPrice}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Why Choose Us / Trust Pillars */}
      <section className="bg-slate-900 text-white py-16 rounded-3xl mx-4 sm:mx-6 lg:mx-8 px-6 sm:px-12 relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase font-bold tracking-widest text-sky-400 bg-sky-950/60 px-3 py-1 rounded-full border border-sky-800/40">
              Local Ground Strength
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl text-white">
              Why 12,000+ Travelers Trust Pinnacle Himalayas
            </h2>
            <p className="mt-2 text-slate-300 text-sm">
              We live in the mountains we show you. No call center brokers, no hidden taxi union surcharges.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-base text-white">Local Mountain Guides</h4>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                Native Pahadi tour leaders & licensed drivers who know secret trails, safest routes, and best local dhaba delicacies.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4">
                <Shield className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-base text-white">100% Sanitized & Safe</h4>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                Handpicked 4-star mountain view cottages, sanitized luxury Innova cabs, and high-altitude emergency oxygen kits.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center mb-4">
                <Award className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-base text-white">Transparent Pricing</h4>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                All vehicle fuel, green tax, toll passes, hotel meals, and permits are included upfront. Zero surprise fees on arrival.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center mb-4">
                <Clock className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-base text-white">24x7 Realtime Assistance</h4>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                Direct operations managers in Manali, Shimla & Rishikesh on-call 24 hours a day to handle any weather updates or route shifts.
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={() => onOpenBookModal()}
              className="inline-flex items-center gap-2 bg-white text-slate-900 hover:bg-slate-100 font-bold px-7 py-3 rounded-full shadow-lg transition-transform active:scale-95 text-sm"
            >
              <span>Build Custom Himachal / Uttarakhand Itinerary</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. Verified Traveler Reviews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs uppercase font-bold text-sky-700 bg-sky-50 px-3 py-1 rounded-full">
            Real Experiences
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900">
            Loved By Families, Trekkers & Couples
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Read authentic reviews from guests who traveled across Himachal & Uttarakhand with us
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-3">
                  {[...Array(review.rating)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                  "{review.comment}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    className="w-10 h-10 rounded-full object-cover border border-slate-200"
                  />
                  <div>
                    <h5 className="font-bold text-xs text-slate-900">{review.name}</h5>
                    <p className="text-[11px] text-slate-400">{review.city}</p>
                  </div>
                </div>

                <span className="text-[10px] bg-slate-100 font-medium text-slate-600 px-2.5 py-1 rounded-full max-w-[120px] truncate">
                  {review.tour}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Frequently Asked Questions */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <span className="text-xs font-bold text-sky-700 bg-sky-50 px-3 py-1 rounded-full uppercase">
            Got Questions?
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900">
            Frequently Asked Questions
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Everything you need to know before visiting Himachal Pradesh and Uttarakhand
          </p>
        </div>

        <div className="space-y-3">
          {FAQ_DATA.map((item, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={index}
                className="border border-slate-200 rounded-2xl overflow-hidden bg-white transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  className="w-full p-4 sm:p-5 text-left font-bold text-xs sm:text-sm text-slate-800 flex items-center justify-between gap-4 hover:bg-slate-50"
                >
                  <span>{item.question}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Bottom Conversion CTA Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-sky-900 via-indigo-950 to-slate-900 p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="max-w-xl text-center md:text-left">
            <span className="text-xs font-semibold uppercase tracking-wider text-sky-300">
              Plan Ahead & Save Up to 25%
            </span>
            <h3 className="mt-2 text-2xl sm:text-3xl font-black">
              Ready for Your Himalayan Journey?
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-slate-300">
              Speak with a local travel curator in Himachal today. We guarantee the best vehicle condition, clean cozy cottages, and honest mountain hospitality.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow transition-all active:scale-95"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>

            <button
              onClick={() => onOpenBookModal()}
              className="w-full sm:w-auto px-6 py-3.5 bg-white hover:bg-slate-100 text-slate-950 rounded-2xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow transition-all active:scale-95"
            >
              <span>Instant Call Request</span>
              <PhoneCall className="w-4 h-4 text-sky-600" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
