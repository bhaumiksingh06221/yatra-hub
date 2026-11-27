import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, User, Menu, X, ChevronDown, ChevronRight, Compass } from 'lucide-react';

export default function Navbar({ onOpenLogin }) {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMobileMenu, setExpandedMobileMenu] = useState(null);

  const isActive = (path) => location.pathname === path;

  useEffect(() => {
    setMobileOpen(false);
    setExpandedMobileMenu(null);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const toggleMobileSubmenu = (label) => {
    setExpandedMobileMenu(prev => prev === label ? null : label);
  };

  const navItems = [
    { label: 'Home', path: '/' },
    {
      label: 'About Us',
      path: '/about',
      dropdown: [
        { label: 'About Us', path: '/about' },
        { label: 'Blogs & Guides', path: '/blogs' },
        { label: 'Contact', path: '/about#contact-support' }
      ]
    },
    { label: 'Themes', path: '/themes' },
    { label: 'Destinations', path: '/destinations' },
    {
      label: 'Book Now',
      path: '/hotels',
      dropdown: [
        { label: 'Hotels & Resorts', path: '/hotels' },
        { label: 'Homestays', path: '/hotels' },
        { label: 'Tour Operators', path: '/tour-operators' },
        { label: 'Transport & Cabs', path: '/transport' }
      ]
    },
    {
      label: 'Explore',
      path: '/festivals',
      dropdown: [
        { label: 'Festivals & Events', path: '/festivals' },
        { label: 'Travel Blogs', path: '/blogs' },
        { label: 'Photo Gallery', path: '/#photo-gallery' }
      ]
    },
    {
      label: 'Register',
      path: '/register',
      dropdown: [
        { label: 'Hotel Registration', path: '/register' },
        { label: 'Tour & Travel Registration', path: '/register' }
      ]
    }
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-xs w-full">
      {/* Top Welcome Bar */}
      <div className="bg-slate-900 text-white text-center py-1 sm:py-1.5 px-3 text-[10px] sm:text-xs font-medium tracking-wide truncate">
        Welcome to Pinnacle Himalayas Tourism — Himachal Pradesh &amp; Uttarakhand
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 h-14 sm:h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3 min-w-0 shrink">
            <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-xl bg-[#e6513b] text-white flex items-center justify-center shadow-xs shrink-0">
              <Compass className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
            </div>
            <div className="min-w-0">
              <span className="text-sm sm:text-lg md:text-xl font-extrabold text-slate-900 tracking-tight block leading-none truncate">
                Himachal &amp; UK
              </span>
              <span className="text-[9px] sm:text-[10px] md:text-[11px] font-semibold text-[#e6513b] tracking-wider uppercase block mt-0.5 truncate">
                Tourism Board Portal
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center h-full shrink-0">
            {navItems.map((item) => (
              <div key={item.label} className="relative group h-full flex items-center">
                <Link
                  to={item.path}
                  className={`px-2.5 xl:px-4 2xl:px-5 h-full flex items-center gap-1 text-xs xl:text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive(item.path)
                      ? 'bg-[#e6513b] text-white'
                      : 'text-slate-700 hover:bg-[#e6513b]/10 hover:text-[#e6513b]'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.dropdown && <ChevronDown className="w-3.5 h-3.5 opacity-75 shrink-0" />}
                </Link>

                {item.dropdown && (
                  <div className="absolute top-full left-0 w-56 bg-white shadow-xl border border-slate-100 rounded-b-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-150 z-50">
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.label}
                        to={sub.path}
                        className="block px-4 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-[#e6513b]"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right Icons */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <Link
              to="/hotels"
              className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:border-[#e6513b] hover:text-[#e6513b] transition-colors"
              title="Search Hotels & Tours"
              aria-label="Search Hotels and Tours"
            >
              <Search className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={onOpenLogin}
              className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:border-[#e6513b] hover:text-[#e6513b] transition-colors"
              title="Login / Signup"
              aria-label="Login or Sign up"
            >
              <User className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Drawer with Full Accordion */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 px-3 sm:px-6 py-4 space-y-1 shadow-xl max-h-[calc(100dvh-88px)] overflow-y-auto">
          {navItems.map((item) => (
            <div key={item.label} className="border-b border-slate-50 last:border-none pb-1">
              <div className="flex items-center justify-between gap-1">
                <Link
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={`flex-1 min-h-[44px] flex items-center px-3 rounded-lg text-sm font-semibold transition-colors ${
                    isActive(item.path) ? 'bg-[#e6513b] text-white' : 'text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </Link>
                {item.dropdown && (
                  <button
                    type="button"
                    onClick={() => toggleMobileSubmenu(item.label)}
                    className="min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-500 hover:text-slate-800 rounded-lg hover:bg-slate-50"
                    aria-label={`Expand ${item.label} submenu`}
                    aria-expanded={expandedMobileMenu === item.label}
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        expandedMobileMenu === item.label ? 'rotate-180 text-[#e6513b]' : ''
                      }`}
                    />
                  </button>
                )}
              </div>

              {/* Sub-links in Mobile */}
              {item.dropdown && expandedMobileMenu === item.label && (
                <div className="pl-3 pr-2 py-1.5 space-y-1 bg-slate-50/70 rounded-lg mt-1 mb-2">
                  {item.dropdown.map((sub) => (
                    <Link
                      key={sub.label}
                      to={sub.path}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between min-h-[40px] px-3 text-xs sm:text-sm font-medium text-slate-600 hover:text-[#e6513b] hover:bg-white rounded-md"
                    >
                      <span>{sub.label}</span>
                      <ChevronRight className="w-3.5 h-3.5 opacity-40" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Quick Mobile CTAs */}
          <div className="pt-3 grid grid-cols-2 gap-2.5">
            <Link
              to="/hotels"
              onClick={() => setMobileOpen(false)}
              className="min-h-[44px] flex items-center justify-center bg-[#e6513b] text-white text-xs sm:text-sm font-bold rounded-xl shadow-xs"
            >
              Book Hotel
            </Link>
            <Link
              to="/transport"
              onClick={() => setMobileOpen(false)}
              className="min-h-[44px] flex items-center justify-center border border-slate-200 text-slate-700 text-xs sm:text-sm font-bold rounded-xl"
            >
              Hire Cab
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
