import React, { useState } from 'react';

const CargoType = ({ currentStep }) => {
    const [selected, setSelected] = useState('general');

    if (currentStep !== 5) return null;

    const options = [
        {
            id: 'general',
            title: 'General',
            desc: 'Non-dangerous',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
            ),
            color: 'text-blue-700',
            activeBorder: 'border-blue-700',
            activeBg: 'bg-blue-50'
        },
        {
            id: 'dg',
            title: 'DG Goods',
            desc: 'Hazardous substances',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
            ),
            color: 'text-orange-500',
            activeBorder: 'border-orange-500',
            activeBg: 'bg-orange-50'
        },
        {
            id: 'non-stackable',
            title: 'Non-Stackable',
            desc: 'Oversized/Fragile',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
            ),
            color: 'text-purple-600',
            activeBorder: 'border-purple-600',
            activeBg: 'bg-purple-50'
        }
    ];

    return (
        <section className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-3 bg-slate-50/50">
                <svg className="w-5 h-5 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h2 className="text-lg font-bold text-slate-800">Compliance</h2>
            </div>
            <div className="p-6 space-y-4">
                <label className="block text-sm font-bold text-slate-700">Cargo Type</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {options.map((option) => (
                        <label
                            key={option.id}
                            className={`
              relative flex cursor-pointer rounded-2xl border p-4 shadow-sm focus:outline-none transition-all duration-200
              ${selected === option.id ? `${option.activeBorder} ${option.activeBg} ring-1 ${option.activeBorder}` : 'border-slate-200 bg-white hover:border-blue-200'}
            `}
                        >
                            <input
                                type="radio"
                                name="cargo_type"
                                value={option.id}
                                className="sr-only"
                                checked={selected === option.id}
                                onChange={() => setSelected(option.id)}
                            />
                            <div className="flex items-center gap-3">
                                <div className={`${selected === option.id ? option.color : 'text-slate-400'} transition-colors`}>
                                    {option.icon}
                                </div>
                                <div className="flex flex-col">
                                    <p className={`text-sm font-bold ${selected === option.id ? 'text-slate-900' : 'text-slate-700'}`}>{option.title}</p>
                                    <p className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">{option.desc}</p>
                                </div>
                            </div>
                            {selected === option.id && (
                                <div className={`absolute top-2 right-2 ${option.color}`}>
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                </div>
                            )}
                        </label>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CargoType;
