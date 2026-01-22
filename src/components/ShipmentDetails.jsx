import React, { useState } from 'react';

const ShipmentDetails = ({ currentStep }) => {
    const [serviceType, setServiceType] = useState('');

    if (currentStep !== 1) return null;

    return (
        <section className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-3 bg-slate-50/50">
                <svg className="w-5 h-5 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <h2 className="text-lg font-bold text-slate-800">Shipment Details</h2>
            </div>
            <div className="p-6 space-y-4">
                <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Service Type <span className="text-red-500">*</span></label>
                    <div className="relative group">
                        <select 
                            name="service_type"
                            value={serviceType}
                            onChange={(e) => setServiceType(e.target.value)}
                            className="block w-full rounded-xl border-slate-200 bg-white shadow-sm focus:ring-4 focus:ring-blue-100 focus:border-blue-700 py-3.5 pl-4 pr-10 appearance-none transition-all cursor-pointer"
                        >
                            <option value="" disabled selected>Select Service</option>
                            <option value="air">Air Freight - Express</option>
                            <option value="sea">Sea Freight - LCL</option>
                            <option value="land">Land Transport</option>
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-hover:text-blue-700 transition-colors">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>
                    <p className="mt-2 text-xs text-slate-500 font-medium">Choose your preferred shipping method for accurate pricing.</p>
                </div>
            </div>
        </section>
    );
};

export default ShipmentDetails;
