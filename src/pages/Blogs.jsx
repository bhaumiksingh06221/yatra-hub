import React, { useState } from 'react';
import { Clock, User, ChevronRight, Search, ArrowRight, BookOpen, X, CheckCircle2 } from 'lucide-react';
import { BLOGS_DATA } from '../data/detailedData';
import { filterBlogs } from '../utils/bookingUtils';

const CATEGORIES = ['All', 'Road Trips', 'Trekking', 'Yatra & Pilgrim', 'Nature Escapes', 'Winter Travel', 'Photography'];

const EXTRA_BLOGS = [
  {
    id: 'b4',
    date: '20 September 2026',
    title: 'Nainital in December: Lake Reflections, Mall Road Mist & Snow-Dusted Pantabu',
    desc: 'A complete winter guide with temperature averages, best lake-view hotels, rowboat timings, and Corbett day-trip logistics.',
    image: 'https://images.unsplash.com/photo-1571401835393-8c5f35328320?auto=format&fit=crop&w=600&q=80',
    category: 'Winter Travel',
    readTime: '6 min read',
    author: 'Priya Mehrotra'
  },
  {
    id: 'b5',
    date: '10 September 2026',
    title: 'Auli Ski Resort: India\'s Best Ski Slope — Beginner to Advanced Guide',
    desc: 'Cable car timings, ski rental prices, GMVN resort rooms with hot restrooms, and the epic Auli-Gorson bugyal meadow trek.',
    image: 'https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=600&q=80',
    category: 'Winter Travel',
    readTime: '8 min read',
    author: 'Rohit Negi'
  },
  {
    id: 'b6',
    date: '25 August 2026',
    title: 'Dharamshala & McLeod Ganj: 5-Day Itinerary with Triund Trek',
    desc: 'Dalai Lama temple, Tibetan monastery stays, Bhagsu Nag waterfall swimming spots, and Triund night camping fire circles.',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=600&q=80',
    category: 'Trekking',
    readTime: '7 min read',
    author: 'Anjali Sharma'
  },
];

export default function Blogs() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [activeArticle, setActiveArticle] = useState(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const allBlogs = [
    ...BLOGS_DATA.map((b, i) => ({
      ...b,
      category: ['Road Trips', 'Yatra & Pilgrim', 'Nature Escapes'][i % 3],
      readTime: `${5 + i} min read`,
      author: ['Vikram Thakur', 'Sunita Rawat', 'Arjun Kapoor'][i % 3]
    })),
    ...EXTRA_BLOGS
  ];

  const filtered = filterBlogs(allBlogs, search, category);
  const [featured, ...rest] = filtered;

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold tracking-widest text-[#e6513b] uppercase">Travel Journal</span>
          <h1 className="text-3xl sm:text-5xl font-black mt-2">Travel Guides &amp; Blogs</h1>
          <p className="text-slate-300 mt-3 max-w-2xl text-xs sm:text-sm leading-relaxed">
            Expert travel guides, real itineraries, honest hotel reviews, and hidden gems of Himachal Pradesh &amp; Uttarakhand
            — written by our on-ground team.
          </p>

          {/* Search */}
          <div className="mt-6 sm:mt-8 max-w-lg relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search guides, destinations, tips…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 sm:py-3.5 min-h-[44px] rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#e6513b] transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="bg-white border-b border-slate-100 lg:sticky lg:top-[108px] z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex gap-2 overflow-x-auto no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`shrink-0 px-3.5 sm:px-4 py-2 min-h-[40px] rounded-full text-xs font-bold transition-all ${
                category === cat
                  ? 'bg-[#e6513b] text-white shadow'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {filtered.length === 0 ? (
          <div className="text-center py-16 sm:py-20">
            <BookOpen className="w-12 h-12 text-slate-200 mx-auto mb-4" />
            <p className="text-slate-400 font-semibold">No articles found for your search.</p>
            <button
              type="button"
              onClick={() => { setSearch(''); setCategory('All'); }}
              className="mt-4 text-[#e6513b] text-sm font-bold hover:underline"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <>
            {/* Featured Article */}
            {featured && (
              <div className="mb-10 sm:mb-12 group bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden lg:flex">
                <div className="lg:w-1/2 relative overflow-hidden h-56 sm:h-72 lg:h-auto">
                  <img
                    src={featured.image}
                    alt={featured.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#e6513b] text-white text-xs font-bold px-3 py-1 rounded-full">
                      {featured.category}
                    </span>
                  </div>
                </div>
                <div className="lg:w-1/2 p-5 sm:p-8 flex flex-col justify-center">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-400 mb-3 sm:mb-4">
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{featured.readTime}</span>
                    <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" />{featured.author}</span>
                    <span>{featured.date}</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug mb-3">{featured.title}</h2>
                  <p className="text-sm text-slate-500 leading-relaxed mb-6">{featured.desc}</p>
                  <button
                    type="button"
                    onClick={() => setActiveArticle(featured)}
                    className="self-start flex items-center gap-2 text-[#e6513b] font-bold text-sm hover:gap-3 transition-all min-h-[40px]"
                  >
                    Read Full Guide <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Rest of Articles */}
            {rest.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {rest.map((b) => (
                  <div
                    key={b.id}
                    className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
                  >
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={b.image}
                        alt={b.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="bg-[#e6513b] text-white text-[11px] font-bold px-2.5 py-1 rounded-full">
                          {b.category}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5 flex-1 flex flex-col gap-3">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-400">
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{b.readTime}</span>
                        <span className="flex items-center gap-1"><User className="w-3 h-3" />{b.author}</span>
                      </div>
                      <h3 className="font-bold text-slate-900 text-sm leading-snug">{b.title}</h3>
                      <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">{b.desc}</p>
                      <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                        <span className="text-[11px] text-slate-400">{b.date}</span>
                        <button
                          type="button"
                          onClick={() => setActiveArticle(b)}
                          className="flex items-center gap-1 text-xs font-bold text-[#e6513b] hover:gap-2 transition-all min-h-[36px]"
                        >
                          Read More <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Newsletter CTA */}
      <div className="bg-slate-900 py-12 sm:py-16">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <span className="text-xs font-bold tracking-widest text-[#e6513b] uppercase">Stay Updated</span>
          <h2 className="text-2xl sm:text-3xl font-black text-white mt-2 mb-3">Get Travel Guides in Your Inbox</h2>
          <p className="text-slate-400 text-xs sm:text-sm mb-8">
            Weekly itineraries, hotel deals, festival alerts, and snow/road condition updates for HP &amp; UK.
          </p>
          {subscribed ? (
            <div className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-sm font-semibold">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Subscribed! Weekly Himalayan travel guides will arrive in your inbox.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                required
                placeholder="your@email.com"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="w-full sm:flex-1 px-4 py-3 min-h-[44px] rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#e6513b]"
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 min-h-[44px] bg-[#e6513b] hover:bg-[#c9402c] text-white font-bold rounded-xl transition-colors text-sm shrink-0"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-xs flex items-start sm:items-center justify-center p-3 sm:p-4"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden my-auto max-h-[94dvh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-48 sm:h-64 shrink-0">
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/60 text-white hover:bg-black/80 flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
              <span className="absolute bottom-3 left-4 bg-[#e6513b] text-white text-xs font-bold px-3 py-1 rounded-full">
                {activeArticle.category}
              </span>
            </div>
            <div className="p-5 sm:p-7 space-y-4 overflow-y-auto">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{activeArticle.readTime}</span>
                <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" />{activeArticle.author}</span>
                <span>{activeArticle.date}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug">{activeArticle.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{activeArticle.desc}</p>
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/70 text-xs sm:text-sm text-slate-600 space-y-2 leading-relaxed">
                <p>
                  <strong>On-Ground Field Note:</strong> Always verify BRO highway bulletins 24 hours prior to departure, choose verified stays with 24x7 hot water restrooms and room heating, and carry layered windproof shells for evening temperature drops.
                </p>
                <p>
                  <strong>Best Travel Window:</strong> Morning departures between 6:00 AM and 8:00 AM ensure clear valley visibility and smooth mountain pass crossings.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="w-full sm:w-auto px-6 py-2.5 min-h-[44px] bg-[#e6513b] hover:bg-[#c9402c] text-white text-xs font-bold rounded-xl"
              >
                Close Guide
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
