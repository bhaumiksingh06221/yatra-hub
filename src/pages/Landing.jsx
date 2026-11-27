import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowRight } from 'lucide-react';

export default function Landing() {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-sky-100 to-indigo-200 text-slate-900">
      <div className="text-center max-w-2xl space-y-6">
        <div className="inline-flex items-center gap-2 justify-center bg-white/30 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
          <Compass className="w-5 h-5 text-sky-600" />
          <span className="font-semibold text-sky-800">Pinnacle Himalayas</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
          Explore the Himalayas with Tailored Tours
        </h1>
        <p className="text-lg text-slate-800">
          Book unforgettable journeys across Himachal Pradesh and Uttarakhand. Simple. Secure. Personal.
        </p>
        <Link
          to="/login"
          className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-medium px-6 py-3 rounded-full shadow-lg transition-all"
        >
          <span>Get Started</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
