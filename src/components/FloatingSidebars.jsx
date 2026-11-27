import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Trees, Home, Image, Video, CalendarDays, Bus, FileText, Share2 } from 'lucide-react';

export default function FloatingSidebars() {
  const leftLinks = [
    { icon: Building2, label: 'Hotels & Resorts', to: '/#hotels-section' },
    { icon: Trees, label: 'Eco Properties', to: '/themes' },
    { icon: Home, label: 'Homestays', to: '/hotels' },
    { icon: Image, label: 'Photo Gallery', to: '/#photo-gallery' },
    { icon: Bus, label: 'Tour & Travels', to: '/#tour-operators' },
    { icon: Video, label: 'Video Gallery', to: '/#video-gallery' },
    { icon: CalendarDays, label: 'Festivals', to: '/festivals' },
    { icon: FileText, label: 'Blogs', to: '/blogs' }
  ];

  return (
    <>
      {/* Left Floating Quick-Jump Strip (only when viewport has side margin past max-w-7xl) */}
      <div className="hidden min-[1380px]:flex fixed left-0 top-1/2 -translate-y-1/2 z-40 flex-col bg-[#e6513b] rounded-r-xl shadow-lg overflow-hidden">
        {leftLinks.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              to={item.to}
              title={item.label}
              aria-label={item.label}
              className="p-2.5 text-white hover:bg-black/20 transition-colors border-b border-white/15 last:border-none"
            >
              <Icon className="w-4 h-4" />
            </Link>
          );
        })}
      </div>

      {/* Right Floating Social Strip */}
      <div className="hidden min-[1380px]:flex fixed right-0 top-1/2 -translate-y-1/2 z-40 flex-col bg-[#e6513b] rounded-l-xl shadow-lg overflow-hidden">
        <a href="#instagram" title="Instagram" aria-label="Instagram" className="p-2.5 text-white hover:bg-black/20 transition-colors border-b border-white/15">
          <Share2 className="w-4 h-4" />
        </a>
        <a href="#twitter" title="X / Twitter" aria-label="X / Twitter" className="p-2.5 text-white hover:bg-black/20 transition-colors border-b border-white/15">
          <Share2 className="w-4 h-4" />
        </a>
        <a href="#facebook" title="Facebook" aria-label="Facebook" className="p-2.5 text-white hover:bg-black/20 transition-colors border-b border-white/15">
          <Share2 className="w-4 h-4" />
        </a>
        <a href="#youtube" title="YouTube" aria-label="YouTube" className="p-2.5 text-white hover:bg-black/20 transition-colors">
          <Share2 className="w-4 h-4" />
        </a>
      </div>
    </>
  );
}
