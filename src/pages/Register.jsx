import React, { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';

export default function Register() {
  const [isRenewal, setIsRenewal] = useState(false);
  const [renewalId, setRenewalId] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [declarationChecked, setDeclarationChecked] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [selectedFiles, setSelectedFiles] = useState({});

  // Form State matching the video registration
  const [hotelData, setHotelData] = useState({
    hotelName: '',
    proprietorName: '',
    panNo: '',
    floors: '',
    builtUpArea: '',
    totalArea: '',
    address: '',
    mobile: '',
    email: '',
    website: '',
    acRooms: '',
    nonAcRooms: '',
    restaurantCapacity: '',
    barCapacity: '',
    banquetArea: '',
    conferenceArea: '',
    lawnArea: '',
    swimmingPoolArea: '',
    parkingArea: ''
  });

  const handleFileChange = (idx, e) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFiles(prev => ({ ...prev, [idx]: file.name }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!declarationChecked) {
      setErrorMsg('Please check the declaration box to certify the provided information.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-xl w-full text-center shadow-xl border border-slate-200 space-y-4">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            {isRenewal ? 'Renewal Application Submitted!' : 'Application Submitted Successfully!'}
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed max-w-md mx-auto">
            Your application for {isRenewal ? 'renewal' : 'registration'} of <strong>{hotelData.hotelName || 'Your Establishment'}</strong> has been registered with Application ID: <span className="font-bold text-[#e6513b]">#CTB-REG-{(Math.random()*89999+10000).toFixed(0)}</span>.
            The Tourism Board inspection officer will schedule a physical inspection within 7 working days.
          </p>

          <div className="bg-slate-50 p-4 rounded-2xl text-left text-xs space-y-2 border border-slate-200">
            <div className="flex flex-wrap justify-between gap-2">
              <span className="text-slate-500">Registration Tenure:</span>
              <span className="font-bold text-slate-900">3 Years</span>
            </div>
            <div className="flex flex-wrap justify-between gap-2">
              <span className="text-slate-500">Government Inspection Fee:</span>
              <span className="font-bold text-emerald-700">₹5,000 (Payable on UTR/DD)</span>
            </div>
            <div className="flex flex-wrap justify-between gap-2">
              <span className="text-slate-500">Status:</span>
              <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold">Under Scrutiny</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="w-full py-3 min-h-[44px] bg-[#e6513b] text-white font-bold text-xs rounded-xl shadow-md"
          >
            Submit Another Application / Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-8 sm:py-10">
      
      {/* Top Banner with Red Accent */}
      <div className="max-w-5xl mx-auto px-4 mb-6 sm:mb-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div className="min-w-0">
            <span className="text-xs font-bold text-[#e6513b] uppercase tracking-wider block">
              Directorate of Tourism
            </span>
            <h1 className="text-xl sm:text-3xl font-black text-slate-900 mt-1">
              {isRenewal
                ? 'Renewal For Existing Hotel / Resort / Club Registration'
                : 'Application For The Registration of Hotel / Resort / Club'}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setIsRenewal(prev => !prev)}
            className={`px-4 py-2 min-h-[40px] border rounded-xl text-xs font-bold transition-colors shrink-0 ${
              isRenewal
                ? 'bg-[#e6513b] border-[#e6513b] text-white'
                : 'border-slate-300 hover:border-slate-800 text-slate-700 bg-white'
            }`}
          >
            {isRenewal ? 'New Registration' : 'Renewal'}
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4">
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-slate-200 shadow-sm p-4 sm:p-6 md:p-10 space-y-6 sm:space-y-8">
          {isRenewal && (
            <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-4">
              <label className="text-xs font-bold text-slate-800 block mb-1">
                Previous Registration Certificate Number *
              </label>
              <input
                type="text"
                required={isRenewal}
                placeholder="e.g. HP-TR-2023-0842"
                value={renewalId}
                onChange={e => setRenewalId(e.target.value)}
                className="w-full sm:max-w-sm text-xs p-3 rounded-xl border border-amber-300 bg-white focus:outline-none focus:border-[#e6513b]"
              />
            </div>
          )}
          
          {/* SECTION 1: Hotel/Resort/Club Details */}
          <div>
            <div className="flex items-center gap-2 border-l-4 border-[#e6513b] pl-3 mb-4">
              <h3 className="font-black text-base text-slate-900">
                Hotel/Resort/Club Details
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Name of Hotel/Resort/Club *</label>
                <input
                  type="text"
                  required
                  placeholder="Enter name"
                  value={hotelData.hotelName}
                  onChange={e => setHotelData({ ...hotelData, hotelName: e.target.value })}
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#e6513b]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Name of Proprietor/Partner/Director *</label>
                <input
                  type="text"
                  required
                  placeholder="Enter director name"
                  value={hotelData.proprietorName}
                  onChange={e => setHotelData({ ...hotelData, proprietorName: e.target.value })}
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#e6513b]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Pan No. *</label>
                <input
                  type="text"
                  required
                  placeholder="Enter pan no."
                  value={hotelData.panNo}
                  onChange={e => setHotelData({ ...hotelData, panNo: e.target.value })}
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#e6513b]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">No. of Floor/Stories</label>
                <input
                  type="text"
                  placeholder="No. of Floor/Stories"
                  value={hotelData.floors}
                  onChange={e => setHotelData({ ...hotelData, floors: e.target.value })}
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#e6513b]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Built Up Area (in sq.ft)</label>
                <input
                  type="text"
                  placeholder="Built Up Area"
                  value={hotelData.builtUpArea}
                  onChange={e => setHotelData({ ...hotelData, builtUpArea: e.target.value })}
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#e6513b]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Total Area of Hotel Premises (in sq.ft)</label>
                <input
                  type="text"
                  placeholder="Total Area of Hotel Premises"
                  value={hotelData.totalArea}
                  onChange={e => setHotelData({ ...hotelData, totalArea: e.target.value })}
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#e6513b]"
                />
              </div>

              <div className="sm:col-span-2 md:col-span-3">
                <label className="text-xs font-bold text-slate-700 block mb-1">Address *</label>
                <input
                  type="text"
                  required
                  placeholder="Complete Address with pin code"
                  value={hotelData.address}
                  onChange={e => setHotelData({ ...hotelData, address: e.target.value })}
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#e6513b]"
                />
              </div>
            </div>
          </div>

          {/* SECTION 2: Mailing Address for Communication */}
          <div>
            <div className="flex items-center gap-2 border-l-4 border-[#e6513b] pl-3 mb-4">
              <h3 className="font-black text-base text-slate-900">
                Mailing Address for communication
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Mobile Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="Enter your mobile number"
                  value={hotelData.mobile}
                  onChange={e => setHotelData({ ...hotelData, mobile: e.target.value })}
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#e6513b]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Email *</label>
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={hotelData.email}
                  onChange={e => setHotelData({ ...hotelData, email: e.target.value })}
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#e6513b]"
                />
              </div>

              <div className="sm:col-span-2 md:col-span-1">
                <label className="text-xs font-bold text-slate-700 block mb-1">Website Link</label>
                <input
                  type="url"
                  placeholder="Enter website link"
                  value={hotelData.website}
                  onChange={e => setHotelData({ ...hotelData, website: e.target.value })}
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#e6513b]"
                />
              </div>
            </div>
          </div>

          {/* SECTION 3: Types of Rooms */}
          <div>
            <div className="flex items-center gap-2 border-l-4 border-[#e6513b] pl-3 mb-4">
              <h3 className="font-black text-base text-slate-900">
                Types of Rooms
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Total No. of A/C Room *</label>
                <input
                  type="number"
                  placeholder="Total No. of A/C Room"
                  value={hotelData.acRooms}
                  onChange={e => setHotelData({ ...hotelData, acRooms: e.target.value })}
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#e6513b]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Total No. of Non A/C Room</label>
                <input
                  type="number"
                  placeholder="Total No. of Non A/C Room"
                  value={hotelData.nonAcRooms}
                  onChange={e => setHotelData({ ...hotelData, nonAcRooms: e.target.value })}
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#e6513b]"
                />
              </div>
            </div>
          </div>

          {/* SECTION 4: Facilities Available */}
          <div>
            <div className="flex items-center gap-2 border-l-4 border-[#e6513b] pl-3 mb-4">
              <h3 className="font-black text-base text-slate-900">
                Facilities Available
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Restaurant (Seating Capacity)</label>
                <input
                  type="text"
                  placeholder="Enter seating capacity"
                  value={hotelData.restaurantCapacity}
                  onChange={e => setHotelData({ ...hotelData, restaurantCapacity: e.target.value })}
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#e6513b]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Bar (Seating Capacity)</label>
                <input
                  type="text"
                  placeholder="Enter seating capacity"
                  value={hotelData.barCapacity}
                  onChange={e => setHotelData({ ...hotelData, barCapacity: e.target.value })}
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#e6513b]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Banquet Hall (Area in sq.ft)</label>
                <input
                  type="text"
                  placeholder="Enter area in sq.ft"
                  value={hotelData.banquetArea}
                  onChange={e => setHotelData({ ...hotelData, banquetArea: e.target.value })}
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#e6513b]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Conference Hall (Area in sq.ft)</label>
                <input
                  type="text"
                  placeholder="Enter area in sq.ft"
                  value={hotelData.conferenceArea}
                  onChange={e => setHotelData({ ...hotelData, conferenceArea: e.target.value })}
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#e6513b]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Lawn (Area in sq.ft)</label>
                <input
                  type="text"
                  placeholder="Lawn in sq.ft"
                  value={hotelData.lawnArea}
                  onChange={e => setHotelData({ ...hotelData, lawnArea: e.target.value })}
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#e6513b]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Swimming Pool (Area in sq.ft)</label>
                <input
                  type="text"
                  placeholder="Enter swimming Pool area in sq.ft"
                  value={hotelData.swimmingPoolArea}
                  onChange={e => setHotelData({ ...hotelData, swimmingPoolArea: e.target.value })}
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#e6513b]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Parking (Area in sq.ft)</label>
                <input
                  type="text"
                  placeholder="Enter parking area in sq.ft"
                  value={hotelData.parkingArea}
                  onChange={e => setHotelData({ ...hotelData, parkingArea: e.target.value })}
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#e6513b]"
                />
              </div>
            </div>
          </div>

          {/* SECTION 5: Required Documents Upload Grid (The red Choose File buttons from video 04:50) */}
          <div>
            <div className="flex items-center gap-2 border-l-4 border-[#e6513b] pl-3 mb-4">
              <h3 className="font-black text-base text-slate-900">
                Required Documents
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {[
                'Land Registry/Rent Agreement *',
                'Khasra B-1 of land/copy of contract *',
                'Food License',
                'Registration of Municipal Corporation/Panchayat *',
                'Photocopy of Partnership Deed/Company Registration',
                'Certificate of arrangements made for fire safety *',
                'PAN Card *',
                'Aadhar Card *',
                'Bar License'
              ].map((doc, idx) => (
                <div key={idx} className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex flex-col justify-between min-w-0">
                  <span className="text-[11px] font-bold text-slate-800 line-clamp-2">{doc}</span>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span className="text-[10px] text-slate-500 truncate min-w-0 flex-1">
                      {selectedFiles[idx] || 'No file chosen'}
                    </span>
                    <label className="px-3 py-2 min-h-[36px] flex items-center bg-[#e6513b] hover:bg-[#c9402c] text-white font-bold text-[10px] rounded-lg cursor-pointer transition-colors shrink-0">
                      Choose File
                      <input type="file" onChange={(e) => handleFileChange(idx, e)} className="hidden" />
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION 6: Years of Registration & Fee (From video 04:51) */}
          <div className="bg-red-50/50 p-4 sm:p-5 rounded-2xl border border-red-100 space-y-2">
            <h4 className="font-black text-sm text-slate-900">Years of Registration</h4>
            <div className="flex flex-wrap items-center gap-3 tabular-nums">
              <span className="text-xl font-black text-[#e6513b]">3 Years</span>
              <span className="text-xl font-black text-slate-900">₹ 5000</span>
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              <strong>Note:</strong> The fixed registration fee is ₹5,000/- (via UTR/DD/NEFT). After registration, the Tourism Board will conduct an annual inspection of safety and guest facilities.
            </p>
          </div>

          {/* SECTION 7: Declaration Checkbox & Minimum Requirements Table (Video 04:52) */}
          <div className="space-y-4">
            <h4 className="font-black text-sm text-slate-900">Declaration</h4>
            <label className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={declarationChecked}
                onChange={e => {
                  setDeclarationChecked(e.target.checked);
                  if (e.target.checked) setErrorMsg('');
                }}
                className="accent-[#e6513b] mt-0.5 w-4 h-4 cursor-pointer shrink-0"
              />
              <span className="leading-relaxed">
                This is certified that above the information given by me is completely true. In case of any discrepancy, the entire responsibility will be mine and the Tourism Board will have the right to cancel the registration.
              </span>
            </label>

            {errorMsg && (
              <div role="alert" className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-[#e6513b]">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Minimum Criteria Table */}
            <div className="overflow-x-auto pt-2">
              <table className="w-full text-xs text-left border border-slate-200 rounded-xl overflow-hidden">
                <thead className="bg-slate-100 text-slate-700 font-bold">
                  <tr>
                    <th className="p-2.5 border-b">S.No.</th>
                    <th className="p-2.5 border-b">Descriptions</th>
                    <th className="p-2.5 border-b">Requirement</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-600">
                  <tr>
                    <td className="p-2.5 font-bold">1</td>
                    <td className="p-2.5">Minimum rooms required for guest accommodation</td>
                    <td className="p-2.5 font-bold text-slate-800 whitespace-nowrap">05 Rooms</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold">2</td>
                    <td className="p-2.5">Restaurant facilities (If more than 10 rooms)</td>
                    <td className="p-2.5 font-bold text-slate-800 whitespace-nowrap">Necessary</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold">3</td>
                    <td className="p-2.5">Arrangement of vehicle parking and lawn</td>
                    <td className="p-2.5 font-bold text-slate-800 whitespace-nowrap">Desirable</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold">4</td>
                    <td className="p-2.5">Room service facility (If more than 10 rooms)</td>
                    <td className="p-2.5 font-bold text-slate-800 whitespace-nowrap">Necessary</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="w-full sm:w-auto px-10 py-3.5 min-h-[44px] bg-[#e6513b] hover:bg-[#c9402c] text-white font-black text-sm rounded-xl shadow-lg transition-transform active:scale-95"
              >
                Submit Application
              </button>
            </div>
          </div>

        </form>
      </div>

    </div>
  );
}
