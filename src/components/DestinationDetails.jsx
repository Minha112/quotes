import React, { useState } from 'react';

const DestinationDetails = ({ currentStep }) => {
    const [destCountry, setDestCountry] = useState('');
    const [destCity, setDestCity] = useState('');
    const [destPostal, setDestPostal] = useState('');

    if (currentStep !== 3) return null;

    return (
        <section className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-3 bg-slate-50/50">
                <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <h2 className="text-lg font-bold text-slate-800">Destination Details</h2>
            </div>
            <div className="p-6 space-y-4">
                <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1.5">Country *</label>
                    <div className="relative group">
                        <select 
                            name="destination_country"
                            value={destCountry}
                            onChange={(e) => setDestCountry(e.target.value)}
                            className="block w-full rounded-xl border-slate-200 bg-white py-3 pl-4 pr-10 appearance-none focus:ring-4 focus:ring-blue-100 focus:border-blue-700 transition-all"
                        >
                            <option value="">Select destination country</option>
                            <option value="US">US-United States</option>
                            <option value="DE">DE-Germany</option>
                            <option value="UK">UK-United Kingdom</option>
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-hover:text-blue-700 transition-colors">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs font-bold text-slate-500 mb-1.5">City *</label>
                        <input 
                            type="text"
                            name="destination_city"
                            value={destCity}
                            onChange={(e) => setDestCity(e.target.value)}
                            disabled={!destCountry}
                            placeholder={destCountry ? "Enter city" : "Select country first"}
                            className={`block w-full rounded-xl py-3 px-4 transition-all ${
                                destCountry
                                    ? 'border-slate-200 bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-700'
                                    : 'border-slate-100 bg-slate-50 cursor-not-allowed opacity-60'
                            }`}
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-slate-500 mb-1.5">Postal Code *</label>
                        <input 
                            type="text" 
                            name="destination_postal"
                            value={destPostal}
                            onChange={(e) => setDestPostal(e.target.value)}
                            disabled={!destCountry}
                            placeholder={destCountry ? "Enter postal code" : "Select country first"}
                            className={`block w-full rounded-xl py-3 px-4 transition-all ${
                                destCountry
                                    ? 'border-slate-200 bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-700'
                                    : 'border-slate-100 bg-slate-50 cursor-not-allowed opacity-60'
                            }`}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DestinationDetails;
