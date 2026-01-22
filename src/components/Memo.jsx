import React, { useState } from 'react';

const Memo = ({ currentStep }) => {
    const [memo, setMemo] = useState('');

    if (currentStep !== 6) return null;

    return (
        <section className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-3 bg-slate-50/50">
                <svg className="w-5 h-5 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                </svg>
                <h2 className="text-lg font-bold text-slate-800">Additional Notes</h2>
            </div>
            <div className="p-6 space-y-4">
                <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Memo</label>
                    <textarea
                        name="memo"
                        value={memo}
                        onChange={(e) => setMemo(e.target.value)}
                        placeholder="Add any special instructions or notes for your shipment..."
                        rows="6"
                        className="block w-full rounded-xl border border-slate-200 bg-white py-3 px-4 focus:ring-4 focus:ring-blue-100 focus:border-blue-700 transition-all resize-none"
                    />
                </div>
            </div>
        </section>
    );
};

export default Memo;
