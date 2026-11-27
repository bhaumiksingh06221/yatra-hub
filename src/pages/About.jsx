import React from 'react';
import { Compass, MapPin, Users, Award, ShieldCheck, Clock } from 'lucide-react';

export default function About() {
  return (
    <div>
      {/* Hero */}
      <div className="relative bg-slate-900 text-white py-14 sm:py-24 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1800&q=85"
          alt="Himalayas"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="text-xs font-bold tracking-widest text-[#f9b234] uppercase">About Us</span>
          <h1 className="mt-2 text-2xl sm:text-4xl md:text-5xl font-black tracking-tight">Pinnacle Himalayas Tourism</h1>
          <p className="mt-4 text-slate-300 max-w-2xl mx-auto text-xs sm:text-sm leading-relaxed">
            Your gateway to authentic, safe, and unforgettable Himalayan travel experiences across Himachal Pradesh and Uttarakhand.
          </p>
        </div>
      </div>

      {/* Stats Row */}
      <div className="bg-[#e6513b] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center">
          {[
            { label: 'Years of Experience', value: '10+' },
            { label: 'Happy Travelers', value: '12,000+' },
            { label: 'Tour Packages', value: '100+' },
            { label: 'Local Partners', value: '200+' }
          ].map(stat => (
            <div key={stat.label}>
              <div className="text-3xl sm:text-4xl font-black tabular-nums">{stat.value}</div>
              <div className="text-xs sm:text-sm text-white/80 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Story Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center">
        <div>
          <span className="text-xs font-bold tracking-widest text-[#e6513b] uppercase">Our Story</span>
          <h2 className="mt-2 text-2xl sm:text-3xl font-black text-slate-900">Born in the Mountains, Built for Travelers</h2>
          <p className="mt-4 text-sm text-slate-600 leading-relaxed">
            Founded in 2016 from a small office in Old Manali, Pinnacle Himalayas was started by a group of passionate mountain lovers who believed that Himachal and Uttarakhand deserved a better, more trustworthy tourism platform.
          </p>
          <p className="mt-3 text-sm text-slate-600 leading-relaxed">
            Today, we connect travelers from across India with verified local hotels, licensed tour operators, certified trek guides, and authentic cultural experiences — all backed by 24x7 on-ground support from our teams in Manali, Shimla, Dharamshala, Rishikesh, and Dehradun.
          </p>
        </div>
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80"
            alt="Spiti Valley"
            referrerPolicy="no-referrer"
            className="rounded-2xl shadow-2xl w-full h-64 sm:h-80 object-cover"
          />
          <div className="hidden sm:block absolute -bottom-4 left-2 lg:-bottom-5 lg:-left-5 bg-[#e6513b] text-white rounded-2xl p-4 sm:p-5 shadow-xl">
            <div className="text-2xl sm:text-3xl font-black">4.9★</div>
            <div className="text-xs text-white/80 mt-0.5">Average Traveler Rating</div>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="bg-slate-50 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12">
            <span className="text-xs font-bold tracking-widest text-[#e6513b] uppercase">Why Us</span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-black text-slate-900">The Pinnacle Difference</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              { icon: MapPin, title: 'Local Mountain Experts', desc: 'Native Pahadi guides and drivers with 10+ years of Himalayan navigation experience.' },
              { icon: ShieldCheck, title: '100% Verified Partners', desc: 'All hotels, operators and guides are government-registered and personally vetted by our team.' },
              { icon: Users, title: 'Personalized Planning', desc: 'Dedicated trip curators for families, couples, solo travelers and corporate groups.' },
              { icon: Award, title: 'Transparent Pricing', desc: 'All-inclusive package pricing — no hidden charges on arrival.' },
              { icon: Clock, title: '24x7 On-Ground Support', desc: 'Real-time weather advisories, BRO road alerts, and emergency response from local offices.' },
              { icon: Compass, title: 'Himalayan Expertise', desc: 'From Spiti 4x4 circuits and Kedarnath heli slots to cozy Kasol riverside camps — we know every route.' }
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-[#e6513b]/10 text-[#e6513b] flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-slate-900">{title}</h4>
                <p className="mt-2 text-xs text-slate-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="text-center mb-10 sm:mb-12">
          <span className="text-xs font-bold tracking-widest text-[#e6513b] uppercase">Get in Touch</span>
          <h2 className="mt-1 text-2xl sm:text-3xl font-black text-slate-900">Contact &amp; Support</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'Himachal Pradesh Head Office', address: 'Old Manali Market, Manali, HP 175131', phone: '+91 98765 43210', email: 'manali@pinnaclehimalayas.com' },
            { title: 'Uttarakhand Branch', address: 'Tapovan, Laxman Jhula, Rishikesh, UK 249192', phone: '+91 98160 12345', email: 'rishikesh@pinnaclehimalayas.com' },
            { title: 'Delhi NCR Coordination', address: 'Sector 18, Noida, Uttar Pradesh 201301', phone: '+91 99100 54321', email: 'delhi@pinnaclehimalayas.com' }
          ].map(office => (
            <div key={office.title} className="bg-slate-50 rounded-2xl border border-slate-200 p-6 min-w-0">
              <h4 className="font-bold text-slate-900 text-sm mb-3">{office.title}</h4>
              <div className="space-y-2 text-xs text-slate-600">
                <div className="flex items-start gap-2"><MapPin className="w-3.5 h-3.5 text-[#e6513b] shrink-0 mt-0.5" /><span>{office.address}</span></div>
                <div className="flex items-center gap-2"><span className="text-[#e6513b]">📞</span><a href={`tel:${office.phone.replace(/\s+/g, '')}`} className="hover:text-[#e6513b]">{office.phone}</a></div>
                <div className="flex items-start gap-2"><span className="text-[#e6513b] shrink-0">✉️</span><a href={`mailto:${office.email}`} className="break-all hover:text-[#e6513b]">{office.email}</a></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
