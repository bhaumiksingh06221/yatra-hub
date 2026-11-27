import React, { useState } from 'react';
import { X, CheckCircle2, ShieldCheck, Calendar, Users, Phone, Mail, User, MapPin } from 'lucide-react';

export default function BookingModal({ tour, onClose, onBookingSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    dates: '2026-05-15',
    travelers: '2',
    pickup: 'Delhi NCR',
    specialRequests: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate booking confirmation process
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
    }, 900);
  };

  const perPersonPrice = tour ? tour.price : 14999;
  const numTravelers = parseInt(formData.travelers, 10) || 1;
  const subtotal = perPersonPrice * numTravelers;
  const advanceAmount = Math.round(subtotal * 0.2); // 20% advance booking deposit

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-start sm:items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      
      <div className="bg-white w-full max-w-xl rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-slate-100 flex flex-col my-auto max-h-[94dvh]">
        
        {/* Modal Top Bar */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between gap-2 bg-slate-50 shrink-0">
          <div className="min-w-0">
            <h3 className="font-bold text-slate-900 text-base sm:text-lg">
              {isSubmitted ? 'Booking Confirmed!' : 'Reserve Your Mountain Tour'}
            </h3>
            <p className="text-xs text-slate-500 truncate">
              {tour ? tour.title : 'Himachal & Uttarakhand Custom Tour'}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking modal"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full hover:bg-slate-200 text-slate-500 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        {isSubmitted ? (
          <div className="p-5 sm:p-8 text-center space-y-4 overflow-y-auto">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h4 className="text-xl sm:text-2xl font-bold text-slate-900">Thank You, {formData.name || 'Traveler'}!</h4>
            <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
              Your provisional booking reference <strong className="text-slate-900">#HIM-2026-{(Math.random() * 8999 + 1000).toFixed(0)}</strong> has been generated. Our travel coordinator in Himachal will call you within <strong className="text-sky-700">15 minutes</strong> to confirm pickup timings and payment preferences.
            </p>

            <div className="bg-slate-50 p-4 rounded-2xl text-left text-xs space-y-2 border border-slate-100 max-w-md mx-auto">
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Selected Tour:</span>
                <span className="font-semibold text-slate-800 text-right">{tour?.title || 'Custom Tour'}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Travel Date:</span>
                <span className="font-semibold text-slate-800">{formData.dates}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Guests:</span>
                <span className="font-semibold text-slate-800">{formData.travelers} Persons</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Pickup:</span>
                <span className="font-semibold text-slate-800">{formData.pickup}</span>
              </div>
              <div className="flex justify-between gap-2 border-t border-slate-200 pt-2 font-bold text-slate-900 tabular-nums">
                <span>Advance Payable (20%):</span>
                <span className="text-emerald-600 font-extrabold">₹{advanceAmount.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
              }}
              className="mt-4 px-6 py-3 min-h-[44px] bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-2xl text-sm transition-all"
            >
              Done & Return to Tours
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4 overflow-y-auto">
            
            {/* Price Preview Strip */}
            <div className="bg-sky-50/70 border border-sky-100 p-3 rounded-2xl flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="tabular-nums">
                <span className="text-sky-800 font-medium">Estimated Total ({numTravelers} pax):</span>
                <p className="text-lg font-black text-sky-950">₹{subtotal.toLocaleString('en-IN')}</p>
              </div>
              <div className="sm:text-right tabular-nums">
                <span className="text-emerald-700 font-semibold bg-emerald-100/80 px-2 py-0.5 rounded text-[11px] inline-block">
                  Pay Only 20% to Lock
                </span>
                <p className="text-xs text-slate-500 mt-0.5 font-medium">₹{advanceAmount.toLocaleString('en-IN')} advance</p>
              </div>
            </div>

            {/* Input fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full pl-9 pr-3 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-slate-900 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number (WhatsApp) *</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full pl-9 pr-3 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-slate-900 transition-colors"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address *</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    placeholder="name@gmail.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-9 pr-3 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-slate-900 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Pickup City</label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <select
                    value={formData.pickup}
                    onChange={(e) => setFormData({ ...formData, pickup: e.target.value })}
                    className="w-full pl-9 pr-3 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-slate-900 bg-white cursor-pointer"
                  >
                    <option value="Delhi NCR">Delhi NCR (Airport/Rly)</option>
                    <option value="Chandigarh">Chandigarh</option>
                    <option value="Dehradun">Dehradun</option>
                    <option value="Haridwar">Haridwar</option>
                    <option value="Manali">Direct in Manali</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Travel Date</label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="date"
                    value={formData.dates}
                    onChange={(e) => setFormData({ ...formData, dates: e.target.value })}
                    className="w-full pl-9 pr-3 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Total Travelers</label>
                <div className="relative">
                  <Users className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <select
                    value={formData.travelers}
                    onChange={(e) => setFormData({ ...formData, travelers: e.target.value })}
                    className="w-full pl-9 pr-3 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-slate-900 bg-white cursor-pointer"
                  >
                    <option value="1">1 Person (Solo)</option>
                    <option value="2">2 Persons (Couple)</option>
                    <option value="3">3 Persons</option>
                    <option value="4">4 Persons (Family)</option>
                    <option value="6">6 Persons (Tempo/Group)</option>
                    <option value="10">10+ Persons</option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Special Preferences / Customizations</label>
              <textarea
                rows="2"
                placeholder="e.g. Vegetarian food, river-facing room, elderly assistance, or helicopter slot inquiry..."
                value={formData.specialRequests}
                onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                className="w-full p-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-slate-900"
              />
            </div>

            {/* Invariant & Trust badge */}
            <div className="flex items-center gap-2 text-[11px] text-slate-500 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Zero cancellation fee up to 10 days before travel. Safe & verified local operators.</span>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm rounded-2xl shadow-md transition-all active:scale-98 disabled:opacity-50"
              >
                {loading ? 'Processing Reservation...' : `Reserve Now (Pay ₹${advanceAmount.toLocaleString('en-IN')} Later)`}
              </button>
            </div>

          </form>
        )}

      </div>

    </div>
  );
}
