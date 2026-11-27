import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Phone, Mail, MapPin, Share2, Shield } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#e6513b] flex items-center justify-center">
                <Compass className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-lg font-black text-white block">Pinnacle Himalayas</span>
                <span className="text-xs text-[#e6513b] font-semibold">Tourism Board Portal</span>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Himachal Pradesh & Uttarakhand's premier tourism destination portal. Connecting travelers with verified local hotels, tour operators, trek guides, and unique Himalayan experiences.
            </p>
            <div className="space-y-2 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#e6513b] shrink-0 mt-0.5" />
                <span>Head Office: Old Manali, Himachal Pradesh 175131</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>Branch: Tapovan, Rishikesh, Uttarakhand 249192</span>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="w-3.5 h-3.5 text-[#e6513b] shrink-0 mt-0.5" />
                <span className="flex flex-wrap gap-x-2">
                  <a href="tel:+919876543210" className="hover:text-white transition-colors">+91 98765 43210</a>
                  <span aria-hidden="true">|</span>
                  <a href="tel:+919816012345" className="hover:text-white transition-colors">+91 98160 12345</a>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#e6513b] shrink-0" />
                <a href="mailto:travel@pinnaclehimalayas.com" className="hover:text-white transition-colors break-all">
                  travel@pinnaclehimalayas.com
                </a>
              </div>
            </div>
            {/* Social */}
            <div className="flex items-center gap-3 pt-2">
              {[
                { icon: Share2, href: '#instagram', label: 'Instagram' },
                { icon: Share2, href: '#facebook', label: 'Facebook' },
                { icon: Share2, href: '#youtube', label: 'YouTube' },
                { icon: Share2, href: '#twitter', label: 'Twitter / X' }
              ].map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} title={label} aria-label={label}
                  className="w-10 h-10 rounded-full border border-slate-700 hover:border-[#e6513b] hover:bg-[#e6513b]/10 text-slate-400 hover:text-[#e6513b] transition-all flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Himachal Tours */}
          <div>
            <h5 className="text-xs font-black uppercase tracking-wider text-white mb-4">Himachal Tours</h5>
            <ul className="space-y-2.5 text-xs text-slate-400">
              {['Manali & Solang Valley', 'Spiti Valley 4x4', 'Kasol & Parvati Valley', 'Dharamshala & Khajjiar', 'Jibhi & Tirthan Valley', 'Shimla & Kufri'].map(item => (
                <li key={item}>
                  <Link to="/hotels" className="hover:text-[#e6513b] transition-colors inline-block py-0.5">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Uttarakhand Tours */}
          <div>
            <h5 className="text-xs font-black uppercase tracking-wider text-white mb-4">Uttarakhand Tours</h5>
            <ul className="space-y-2.5 text-xs text-slate-400">
              {['Kedarnath & Badrinath', 'Rishikesh Yoga & Rafting', 'Auli Ski Resort', 'Chopta & Tungnath', 'Nainital & Jim Corbett', 'Mussoorie & Dehradun'].map(item => (
                <li key={item}>
                  <Link to="/hotels" className="hover:text-[#e6513b] transition-colors inline-block py-0.5">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="text-xs font-black uppercase tracking-wider text-white mb-4">Quick Links</h5>
            <ul className="space-y-2.5 text-xs text-slate-400">
              {[
                { label: 'Home', path: '/' },
                { label: 'About Us', path: '/about' },
                { label: 'Destinations', path: '/destinations' },
                { label: 'Themes', path: '/themes' },
                { label: 'Hotels & Stays', path: '/hotels' },
                { label: 'Tour Operators', path: '/tour-operators' },
                { label: 'Register', path: '/register' },
                { label: 'Login', path: '/login' }
              ].map(({ label, path }) => (
                <li key={label}>
                  <Link to={path} className="hover:text-[#e6513b] transition-colors inline-block py-0.5">{label}</Link>
                </li>
              ))}
            </ul>

            {/* Trust badges */}
            <div className="mt-6 space-y-2">
              {['HP Tourism Dept. Approved', 'UK Tourism Registered', '100% Refundable Bookings'].map(b => (
                <div key={b} className="flex items-center gap-2 text-[11px] text-emerald-400">
                  <Shield className="w-3 h-3 shrink-0" />
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 text-center sm:text-left">
          <p>© {new Date().getFullYear()} Pinnacle Himalayas Tourism Portal. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link to="/about" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <Link to="/about" className="hover:text-slate-300 transition-colors">Terms of Service</Link>
            <Link to="/about" className="hover:text-slate-300 transition-colors">Cancellation Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
