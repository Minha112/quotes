import React from 'react';

const PackageDetails = ({ items, addItem, removeItem, updateItem, totalWeight, currentStep }) => {
    if (currentStep !== 4) return null;

    return (
        <section className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                    <h2 className="text-lg font-bold text-slate-800">Package Details</h2>
                </div>
                <button
                    type="button"
                    onClick={addItem}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 hover:bg-blue-700 hover:text-white rounded-xl text-sm font-bold transition-all active:scale-95"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Add Item
                </button>
            </div>

            <div className="p-6">
                <div className="space-y-6">
                    {items.map((item, index) => (
                        <div key={item.id} className="relative group bg-slate-50/50 border border-slate-100 rounded-2xl p-5 hover:border-blue-200 hover:bg-white transition-all">
                            <div className="flex items-center justify-between mb-5">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Item {index + 1}</span>
                                {items.length > 1 && (
                                    <button
                                        type="button"
                                        onClick={() => removeItem(item.id)}
                                        className="text-slate-300 hover:text-red-500 transition-colors p-1"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </button>
                                )}
                            </div>
                            <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 mb-2">Weight (kg) *</label>
                                    <input
                                        type="number"
                                        name={`item_${item.id}_weight`}
                                        value={item.weight}
                                        onChange={(e) => updateItem(item.id, 'weight', e.target.value)}
                                        className="block w-full rounded-xl border-slate-200 bg-white py-3 px-4 focus:ring-4 focus:ring-blue-100 focus:border-blue-700 transition-all font-medium"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 mb-2">Length (cm) *</label>
                                    <input
                                        type="number"
                                        name={`item_${item.id}_length`}
                                        value={item.length}
                                        onChange={(e) => updateItem(item.id, 'length', e.target.value)}
                                        className="block w-full rounded-xl border-slate-200 bg-white py-3 px-4 focus:ring-4 focus:ring-blue-100 focus:border-blue-700 transition-all font-medium"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 mb-2">Width (cm) *</label>
                                    <input
                                        type="number"
                                        name={`item_${item.id}_width`}
                                        value={item.width}
                                        onChange={(e) => updateItem(item.id, 'width', e.target.value)}
                                        className="block w-full rounded-xl border-slate-200 bg-white py-3 px-4 focus:ring-4 focus:ring-blue-100 focus:border-blue-700 transition-all font-medium"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 mb-2">Height (cm) *</label>
                                    <input
                                        type="number"
                                        name={`item_${item.id}_height`}
                                        value={item.height}
                                        onChange={(e) => updateItem(item.id, 'height', e.target.value)}
                                        className="block w-full rounded-xl border-slate-200 bg-white py-3 px-4 focus:ring-4 focus:ring-blue-100 focus:border-blue-700 transition-all font-medium"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 mb-2">Quantity *</label>
                                    <input
                                        type="number"
                                        name={`item_${item.id}_quantity`}
                                        value={item.quantity}
                                        onChange={(e) => updateItem(item.id, 'quantity', e.target.value)}
                                        className="block w-full rounded-xl border-slate-200 bg-white py-3 px-4 focus:ring-4 focus:ring-blue-100 focus:border-blue-700 transition-all font-medium"
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-10 pt-10 border-t border-slate-100 flex flex-col items-center">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Total Shipment Weight</span>
                    <div className="flex items-baseline gap-2">
                        <span className="text-5xl font-black text-blue-700 tabular-nums">{totalWeight}</span>
                        <span className="text-xl font-bold text-slate-400">kg</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PackageDetails;
