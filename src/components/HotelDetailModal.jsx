import React, { useState, useMemo } from 'react';
import {
  X, MapPin, Star, Check, ChevronLeft, ChevronRight,
  Car, Bath, BedDouble, ShieldCheck
} from 'lucide-react';
import { calculateNights, calculateHotelTotal } from '../utils/bookingUtils';

export default function HotelDetailModal({ hotel, onClose }) {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview'); // overview | rooms | transport | facilities | nearby | policies
  const [selectedRoom, setSelectedRoom] = useState(hotel?.rooms?.[0] || null);
  const [selectedTransportId, setSelectedTransportId] = useState(hotel?.transportOptions?.[0]?.id || 't-none');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [checkIn, setCheckIn] = useState('2026-12-27');
  const [checkOut, setCheckOut] = useState('2026-12-28');
  const [guestCount, setGuestCount] = useState('1 Room, 2 Adults');

  const nights = useMemo(() => calculateNights(checkIn, checkOut), [checkIn, checkOut]);

  if (!hotel) return null;

  const photos = hotel.gallery && hotel.gallery.length > 0 ? hotel.gallery : [hotel.mainImage];
  const activeRoomPrice = selectedRoom ? selectedRoom.price : hotel.price;
  const activeTransport = hotel.transportOptions?.find(t => t.id === selectedTransportId) || { id: 't-none', label: 'Own Vehicle / Self Arrival', price: 0 };
  const { roomSubtotal, totalTaxes, grandTotal } = calculateHotelTotal({
    roomPrice: activeRoomPrice,
    nights,
    taxesPerNight: hotel.taxes,
    transportPrice: activeTransport.price || 0,
  });

  const handleBookSubmit = (e) => {
    e.preventDefault();
    setBookingConfirmed(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-start sm:items-center justify-center p-0 sm:p-4 lg:p-6 animate-in fade-in duration-200">

      {/* Lightbox for full picture view */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-60 bg-black/95 flex flex-col items-center justify-center p-4">
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 text-white hover:text-red-400 p-2 bg-white/10 rounded-full"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="relative max-w-5xl w-full flex items-center justify-center">
            <button
              onClick={() => setSelectedPhotoIndex((selectedPhotoIndex - 1 + photos.length) % photos.length)}
              className="absolute left-2 text-white p-3 bg-black/50 hover:bg-black/80 rounded-full"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <img
              src={photos[selectedPhotoIndex]}
              alt=""
              className="max-h-[82vh] max-w-full rounded-xl object-contain shadow-2xl"
            />
            <button
              onClick={() => setSelectedPhotoIndex((selectedPhotoIndex + 1) % photos.length)}
              className="absolute right-2 text-white p-3 bg-black/50 hover:bg-black/80 rounded-full"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
          <p className="text-white/80 text-sm mt-3">
            Photo {selectedPhotoIndex + 1} of {photos.length}
          </p>
        </div>
      )}

      {/* Main Modal Container */}
      <div className="bg-white w-full max-w-6xl rounded-none sm:rounded-2xl overflow-hidden shadow-2xl border border-slate-100 flex flex-col h-[100dvh] sm:h-auto sm:max-h-[94dvh] my-auto">

        {/* Top Floating Booking Header Bar */}
        <div className="px-4 sm:px-5 py-2.5 sm:py-3 border-b border-slate-200 bg-white flex items-center justify-between gap-2 sticky top-0 z-30 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-black text-lg sm:text-xl text-[#e6513b] tracking-tight truncate">Pinnacle Himalayas</span>
            <span className="text-xs text-slate-400 border-l pl-3 hidden sm:inline truncate">Official Property &amp; Transport Booking System</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center shrink-0"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1">

          {/* Top Search Bar inside detail page */}
          <div className="bg-slate-50 p-3 sm:p-4 border-b border-slate-200">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2 text-xs">
              <div className="sm:col-span-2 lg:col-span-4 bg-white p-2.5 rounded-xl border border-slate-200 min-w-0">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Destination Property</span>
                <span className="font-bold text-slate-800 truncate block">{hotel.name}</span>
              </div>
              <div className="lg:col-span-2 bg-white p-2.5 rounded-xl border border-slate-200 min-w-0">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Check-in</span>
                <input
                  type="date"
                  value={checkIn}
                  onChange={e => setCheckIn(e.target.value)}
                  aria-label="Check-in date"
                  className="font-bold text-slate-800 bg-transparent w-full focus:outline-none"
                />
              </div>
              <div className="lg:col-span-2 bg-white p-2.5 rounded-xl border border-slate-200 min-w-0">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Check-out</span>
                <input
                  type="date"
                  value={checkOut}
                  onChange={e => setCheckOut(e.target.value)}
                  aria-label="Check-out date"
                  className="font-bold text-slate-800 bg-transparent w-full focus:outline-none"
                />
              </div>
              <div className="lg:col-span-3 bg-white p-2.5 rounded-xl border border-slate-200 min-w-0">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Room &amp; Guest</span>
                <select
                  value={guestCount}
                  onChange={e => setGuestCount(e.target.value)}
                  aria-label="Room and Guests"
                  className="font-bold text-slate-800 bg-transparent w-full focus:outline-none"
                >
                  <option>1 Room, 2 Adults</option>
                  <option>1 Room, 1 Adult</option>
                  <option>2 Rooms, 4 Adults</option>
                  <option>Family (3 Adults, 2 Children)</option>
                </select>
              </div>
              <div className="sm:col-span-2 lg:col-span-1">
                <div className="w-full h-full min-h-[42px] bg-[#e6513b] text-white font-bold rounded-xl flex items-center justify-center shadow text-center px-2 tabular-nums">
                  {nights} {nights === 1 ? 'Night' : 'Nights'}
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 sm:p-6 space-y-6">

            {/* Gallery Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-2 rounded-2xl overflow-hidden bg-slate-100">
              <div
                className="md:col-span-2 h-48 sm:h-64 md:h-88 relative cursor-pointer group"
                onClick={() => { setSelectedPhotoIndex(0); setLightboxOpen(true); }}
              >
                <img
                  src={photos[0]}
                  alt={hotel.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                />
                <span className="absolute bottom-3 left-3 bg-black/60 text-white text-xs px-2.5 py-1 rounded-md backdrop-blur-sm">
                  Click to Expand
                </span>
              </div>
              <div className="md:col-span-2 grid grid-cols-2 gap-2 h-36 sm:h-52 md:h-88">
                {photos.slice(1, 5).map((img, idx) => (
                  <div
                    key={idx}
                    className="relative cursor-pointer group overflow-hidden"
                    onClick={() => { setSelectedPhotoIndex(idx + 1); setLightboxOpen(true); }}
                  >
                    <img
                      src={img}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {idx === Math.min(3, photos.slice(1, 5).length - 1) && (
                      <div className="absolute inset-0 bg-black/50 hover:bg-black/60 transition-colors flex items-center justify-center text-white font-bold text-xs text-center px-2">
                        Show all {photos.length} photos
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex border-b border-slate-200 overflow-x-auto no-scrollbar gap-6 text-sm font-bold text-slate-500">
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'rooms', label: `Rooms & Restrooms (${hotel.rooms?.length || 1})` },
                { id: 'transport', label: 'Transport & Pickup' },
                { id: 'facilities', label: 'Facilities' },
                { id: 'nearby', label: 'Nearby Places' },
                { id: 'policies', label: 'Policies' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`pb-3 whitespace-nowrap transition-colors ${
                    activeTab === tab.id
                      ? 'text-[#e6513b] border-b-2 border-[#e6513b]'
                      : 'hover:text-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab: OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-8 space-y-6">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-[#e6513b] bg-[#e6513b]/10 px-2.5 py-0.5 rounded-full uppercase">
                        {hotel.category}
                      </span>
                      <span className="text-xs font-bold text-sky-800 bg-sky-50 px-2.5 py-0.5 rounded-full">
                        {hotel.state}
                      </span>
                      <div className="flex items-center text-amber-500 text-xs font-bold ml-auto">
                        <Star className="w-3.5 h-3.5 fill-amber-500 mr-1" />
                        <span>{hotel.rating}</span>
                        <span className="text-slate-400 font-normal ml-1">({hotel.reviewsCount} reviews)</span>
                      </div>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-black text-slate-900">{hotel.name}</h2>
                    <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-[#e6513b] shrink-0" />
                      <span>{hotel.address || hotel.subName}</span>
                    </p>
                  </div>

                  {/* Highlights Summary */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
                    <div>
                      <span className="text-[11px] text-slate-400 uppercase font-semibold block">Price Per Night</span>
                      <span className="text-lg font-black text-slate-900">₹{activeRoomPrice.toLocaleString('en-IN')}</span>
                      <span className="text-[10px] text-slate-400 block">+ ₹{hotel.taxes} taxes</span>
                    </div>
                    <div>
                      <span className="text-[11px] text-slate-400 uppercase font-semibold block">Capacity</span>
                      <span className="text-sm font-bold text-slate-800">Up to {hotel.guests} Guests</span>
                    </div>
                    <div>
                      <span className="text-[11px] text-slate-400 uppercase font-semibold block">Restroom &amp; Hot Water</span>
                      <span className="text-sm font-bold text-emerald-600">24x7 Western + Geyser</span>
                    </div>
                    <div>
                      <span className="text-[11px] text-slate-400 uppercase font-semibold block">Cab / Pickup</span>
                      <span className="text-sm font-bold text-sky-600">Available</span>
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <h3 className="font-bold text-slate-900 text-base mb-2">About Property</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {hotel.description}
                    </p>
                  </div>

                  {/* Rest Room & Hygiene Guarantee */}
                  {hotel.restRoomFeatures && (
                    <div className="bg-sky-50/70 border border-sky-100 rounded-2xl p-4">
                      <h3 className="font-bold text-slate-900 text-sm mb-2.5 flex items-center gap-2">
                        <Bath className="w-4 h-4 text-sky-700" />
                        <span>Rest Room &amp; Washroom Standards</span>
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {hotel.restRoomFeatures.map((rf, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                            <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span>{rf}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Facilities & Services Grid */}
                  <div>
                    <h3 className="font-bold text-slate-900 text-base mb-3">Facilities &amp; Services</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {hotel.amenities.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-700">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Nearby Places */}
                  <div>
                    <h3 className="font-bold text-slate-900 text-base mb-3">Nearby Places</h3>
                    <div className="space-y-2">
                      {hotel.nearbyPlaces?.map((place, idx) => (
                        <div key={idx} className="flex items-center justify-between text-xs p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                          <span className="font-medium text-slate-800">{place.name}</span>
                          <span className="text-[#e6513b] font-bold">{place.distance}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Sticky Reservation Box */}
                <div className="lg:col-span-4">
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 sticky top-20 shadow-md">
                    <div className="border-b border-slate-200 pb-4 mb-4">
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-black text-slate-900">₹{activeRoomPrice.toLocaleString('en-IN')}</span>
                        <span className="text-xs text-slate-400 line-through">₹{hotel.originalPrice.toLocaleString('en-IN')}</span>
                        <span className="text-xs text-slate-500">/ Per Night</span>
                      </div>
                      {selectedRoom && (
                        <p className="text-xs font-bold text-slate-800 mt-1 flex items-center gap-1.5">
                          <BedDouble className="w-3.5 h-3.5 text-[#e6513b]" />
                          <span>{selectedRoom.name}</span>
                        </p>
                      )}
                      <p className="text-[11px] text-emerald-600 font-semibold mt-0.5">
                        ✓ ₹{hotel.taxes}/night taxes &amp; fees transparent billing
                      </p>
                    </div>

                    <form onSubmit={handleBookSubmit} className="space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div>
                          <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Your Name *</label>
                          <input
                            type="text"
                            required
                            placeholder="Full Name"
                            value={guestName}
                            onChange={e => setGuestName(e.target.value)}
                            className="w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-white min-h-[40px]"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Mobile *</label>
                          <input
                            type="tel"
                            required
                            placeholder="+91 98..."
                            value={guestPhone}
                            onChange={e => setGuestPhone(e.target.value)}
                            className="w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-white min-h-[40px]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Check-in / Check-out ({nights} {nights === 1 ? 'Night' : 'Nights'})</label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <input
                            type="date"
                            required
                            value={checkIn}
                            onChange={e => setCheckIn(e.target.value)}
                            aria-label="Reservation check-in date"
                            className="w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-white min-h-[40px]"
                          />
                          <input
                            type="date"
                            required
                            value={checkOut}
                            onChange={e => setCheckOut(e.target.value)}
                            aria-label="Reservation check-out date"
                            className="w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-white min-h-[40px]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Transport / Pickup Add-on</label>
                        <select
                          value={selectedTransportId}
                          onChange={e => setSelectedTransportId(e.target.value)}
                          className="w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-white font-medium"
                        >
                          {hotel.transportOptions?.map(t => (
                            <option key={t.id} value={t.id}>
                              {t.label} {t.price > 0 ? `(+₹${t.price})` : '(Free)'}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="p-3 bg-white rounded-xl border border-slate-200 text-xs space-y-1.5">
                        <div className="flex justify-between text-slate-600">
                          <span>Room ({nights} {nights === 1 ? 'night' : 'nights'}):</span>
                          <span>₹{roomSubtotal.toLocaleString('en-IN')}</span>
                        </div>
                        {activeTransport.price > 0 && (
                          <div className="flex justify-between text-slate-600">
                            <span>Transport Pickup:</span>
                            <span>₹{activeTransport.price.toLocaleString('en-IN')}</span>
                          </div>
                        )}
                        <div className="flex justify-between text-slate-600">
                          <span>Govt. Tax &amp; Service:</span>
                          <span>₹{totalTaxes.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="flex justify-between font-black text-slate-900 border-t pt-1.5">
                          <span>Total Payable:</span>
                          <span className="text-[#e6513b]">₹{grandTotal.toLocaleString('en-IN')}</span>
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-3.5 bg-[#e6513b] hover:bg-[#c9402c] text-white font-black text-sm rounded-xl shadow-lg transition-all active:scale-98"
                      >
                        Instant Reserve / Book Now
                      </button>

                      <p className="text-[10px] text-center text-slate-400">
                        🔒 Pay at Hotel or Online • No cancellation fee up to 48 hrs
                      </p>
                    </form>
                  </div>
                </div>
              </div>
            )}

            {/* Tab: ROOMS & RESTROOMS */}
            {activeTab === 'rooms' && (
              <div className="space-y-4">
                <h3 className="font-bold text-slate-900 text-lg">Available Room Categories &amp; Restroom Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {hotel.rooms?.map((room) => {
                    const isSelected = selectedRoom?.id === room.id;
                    return (
                      <div
                        key={room.id}
                        className={`border-2 rounded-2xl p-5 bg-white shadow-xs flex flex-col justify-between transition-all ${
                          isSelected ? 'border-[#e6513b] bg-red-50/20' : 'border-slate-200'
                        }`}
                      >
                        <div>
                          <div className="flex flex-wrap justify-between items-start gap-2">
                            <h4 className="font-black text-base text-slate-900">{room.name}</h4>
                            <span className="text-lg font-black text-[#e6513b] shrink-0 tabular-nums">₹{room.price.toLocaleString('en-IN')}/night</span>
                          </div>
                          <p className="text-xs text-slate-500 mt-1">Bed: {room.bed} • Capacity: {room.capacity}</p>

                          {room.restroom && (
                            <div className="mt-3 p-2.5 bg-sky-50 border border-sky-100 rounded-xl text-xs text-sky-900 flex items-start gap-2">
                              <Bath className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
                              <span><strong>Rest Room:</strong> {room.restroom}</span>
                            </div>
                          )}

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {room.features?.map((f, i) => (
                              <span key={i} className="text-[11px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-medium">
                                ✓ {f}
                              </span>
                            ))}
                          </div>
                        </div>

                        <button
                          onClick={() => {
                            setSelectedRoom(room);
                            setActiveTab('overview');
                          }}
                          className={`mt-6 w-full py-2.5 font-bold text-xs rounded-xl transition-colors ${
                            isSelected
                              ? 'bg-[#e6513b] text-white'
                              : 'bg-slate-900 hover:bg-slate-800 text-white'
                          }`}
                        >
                          {isSelected ? 'Selected Room — Proceed to Book' : 'Choose this Room & Update Price'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Tab: TRANSPORT & PICKUP */}
            {activeTab === 'transport' && (
              <div className="space-y-4">
                <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
                  <Car className="w-5 h-5 text-[#e6513b]" />
                  <span>Available Transport &amp; Transfer Options</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Add verified mountain cabs, airport/railway station pickups, or 4x4 snow vehicles directly with your stay booking.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {hotel.transportOptions?.map(t => {
                    const isPicked = selectedTransportId === t.id;
                    return (
                      <div
                        key={t.id}
                        onClick={() => setSelectedTransportId(t.id)}
                        className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                          isPicked ? 'border-[#e6513b] bg-red-50/30' : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <Car className={`w-5 h-5 ${isPicked ? 'text-[#e6513b]' : 'text-slate-400'}`} />
                            <span className="text-sm font-black text-slate-900">
                              {t.price === 0 ? 'Free / Included' : `+₹${t.price.toLocaleString('en-IN')}`}
                            </span>
                          </div>
                          <h4 className="font-bold text-xs sm:text-sm text-slate-900">{t.label}</h4>
                          <p className="text-[11px] text-slate-500 mt-1">
                            {t.price === 0 ? 'Complimentary secure on-site parking included.' : 'Includes driver allowance, hill tolls, green tax & luggage space.'}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedTransportId(t.id);
                            setActiveTab('overview');
                          }}
                          className={`mt-4 w-full py-2 rounded-xl text-xs font-bold ${
                            isPicked ? 'bg-[#e6513b] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          {isPicked ? 'Selected Transfer' : 'Select Transfer'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Tab: POLICIES */}
            {activeTab === 'policies' && (
              <div className="space-y-4 max-w-2xl text-xs sm:text-sm text-slate-600 leading-relaxed">
                <h3 className="font-bold text-slate-900 text-base">Check-in Policies &amp; Terms</h3>
                <ul className="list-disc pl-5 space-y-2">
                  {hotel.policies?.map((policy, i) => (
                    <li key={i}>{policy}</li>
                  ))}
                  <li>Couples welcome with valid local or national ID proof.</li>
                  <li>All attached restrooms are sanitized prior to every check-in.</li>
                  <li>Late check-out subject to room availability and nominal fee.</li>
                </ul>
              </div>
            )}

            {/* Tab: FACILITIES */}
            {activeTab === 'facilities' && (
              <div className="space-y-3">
                <h3 className="font-bold text-slate-900 text-base">All Property &amp; Restroom Facilities</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  {hotel.amenities?.map((item, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-2 font-medium">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab: NEARBY */}
            {activeTab === 'nearby' && (
              <div className="space-y-3">
                <h3 className="font-bold text-slate-900 text-base">Nearby Attractions &amp; Transport Hubs</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {hotel.nearbyPlaces?.map((p, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex justify-between text-xs">
                      <span className="font-bold text-slate-800">{p.name}</span>
                      <span className="text-[#e6513b] font-bold">{p.distance}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>

        {/* Modal Booking Confirmation Screen */}
        {bookingConfirmed && (
          <div className="fixed inset-0 z-60 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-start sm:items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-5 sm:p-8 max-w-md w-full text-center shadow-2xl my-auto max-h-[94dvh] overflow-y-auto">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-black text-slate-900">Reservation Confirmed!</h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Thank you, <strong>{guestName || 'Guest'}</strong>! Your booking ID is <strong className="text-slate-800">#PH-HTL-{(Math.random() * 89999 + 10000).toFixed(0)}</strong>.
                Confirmation sent to <strong>{guestPhone || 'your mobile'}</strong>.
              </p>
              <div className="mt-4 p-3 bg-slate-50 rounded-xl text-left text-xs space-y-1.5 border border-slate-200">
                <div><strong>Property:</strong> {hotel.name}</div>
                {selectedRoom && <div><strong>Room:</strong> {selectedRoom.name}</div>}
                <div><strong>Dates:</strong> {checkIn} to {checkOut} ({nights} nights)</div>
                <div><strong>Transport:</strong> {activeTransport.label}</div>
                <div className="pt-1 border-t border-slate-200 font-black text-[#e6513b]">
                  Total Payable: ₹{grandTotal.toLocaleString('en-IN')}
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setBookingConfirmed(false);
                  onClose();
                }}
                className="mt-6 w-full py-3 min-h-[44px] bg-[#e6513b] text-white font-bold text-xs rounded-xl"
              >
                Close &amp; Return
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
