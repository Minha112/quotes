import React, { useState, useEffect } from 'react';
import ShipmentDetails from './components/ShipmentDetails';
import OriginDetails from './components/OriginDetails';
import DestinationDetails from './components/DestinationDetails';
import PackageDetails from './components/PackageDetails';
import CargoType from './components/CargoType';
import Memo from './components/Memo';

const App = () => {
  const [items, setItems] = useState([
    { id: 1, weight: 0, length: 0, width: 0, height: 0, quantity: 1 }
  ]);
  const [totalWeight, setTotalWeight] = useState(0);
  const [currentStep, setCurrentStep] = useState(1);

  useEffect(() => {
    const total = items.reduce((acc, item) => acc + (Number(item.weight) * Number(item.quantity)), 0);
    setTotalWeight(total.toFixed(1));
  }, [items]);

  const addItem = () => {
    setItems([...items, { id: items.length + 1, weight: 0, length: 0, width: 0, height: 0, quantity: 1 }]);
  };

  const removeItem = (id) => {
    if (items.length > 1) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const updateItem = (id, field, value) => {
    setItems(items.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submitted', { items, totalWeight });
    alert('Quote request submitted successfully!');
  };

  const steps = [
    { id: 1, label: 'Shipment Details', icon: '📦' },
    { id: 2, label: 'Origin', icon: '📍' },
    { id: 3, label: 'Destination', icon: '🎯' },
    { id: 4, label: 'Package', icon: '📦' },
    { id: 5, label: 'Compliance', icon: '✅' },
    { id: 6, label: 'Memo', icon: '📝' },
  ];

  return (
    <div className="bg-slate-50 min-h-screen text-slate-900 font-sans">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold tracking-tighter text-blue-900">MERIDIAN</span>
              <span className="text-xs font-semibold px-2 py-0.5 bg-blue-100 text-blue-800 rounded">LOGISTICS</span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-sm font-medium text-slate-600 hover:text-blue-700 transition-colors">Track Shipment</a>
              <a href="#" className="text-sm font-medium text-slate-600 hover:text-blue-700 transition-colors">Services</a>
              <a href="#" className="text-sm font-medium text-blue-700 border-b-2 border-blue-700 pb-1">Get Quote</a>
            </nav>
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <span className="hidden sm:inline">My Account</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="space-y-3">
              {steps.map((step) => (
                <button
                  key={step.id}
                  onClick={() => setCurrentStep(step.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    currentStep === step.id
                      ? 'bg-blue-700 text-white shadow-lg'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className={`flex items-center justify-center w-8 h-8 rounded-full font-bold ${
                    currentStep === step.id
                      ? 'bg-white/20'
                      : 'bg-slate-200'
                  }`}>
                    {step.id}
                  </span>
                  <span className="text-sm font-semibold">{step.label}</span>
                </button>
              ))}
            </div>
          </aside>

          {/* Main Content */}
          <section className="lg:col-span-3">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-slate-900">Shipment Details</h1>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              <ShipmentDetails currentStep={currentStep} />
              <OriginDetails currentStep={currentStep} />
              <DestinationDetails currentStep={currentStep} />
              <PackageDetails 
                items={items} 
                addItem={addItem} 
                removeItem={removeItem} 
                updateItem={updateItem} 
                totalWeight={totalWeight}
                currentStep={currentStep}
              />
              <CargoType currentStep={currentStep} />
              <Memo currentStep={currentStep} />

              {/* Navigation Buttons */}
              <div className="flex gap-4 justify-end">
                {currentStep > 1 && (
                  <button
                    type="button"
                    onClick={() => setCurrentStep(currentStep - 1)}
                    className="px-6 py-3 bg-slate-200 text-slate-700 rounded-lg font-semibold hover:bg-slate-300 transition-all"
                  >
                    Back
                  </button>
                )}
                {currentStep < 6 && (
                  <button
                    type="button"
                    onClick={() => setCurrentStep(currentStep + 1)}
                    className="px-6 py-3 bg-blue-700 text-white rounded-lg font-semibold hover:bg-blue-800 transition-all"
                  >
                    Next →
                  </button>
                )}
                {currentStep === 6 && (
                  <button
                    type="submit"
                    className="px-8 py-3 bg-blue-700 text-white rounded-lg font-semibold hover:bg-blue-800 transition-all"
                  >
                    Submit
                  </button>
                )}
              </div>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
};

export default App;
