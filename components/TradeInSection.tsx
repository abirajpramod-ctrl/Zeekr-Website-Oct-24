import React, { useState } from 'react';
import { CarExchangeIcon } from './IconComponents';

interface TradeInSectionProps {
  onContinue: () => void;
}

const TradeInSection = React.forwardRef<HTMLElement, TradeInSectionProps>(({ onContinue }, ref) => {
  const [showForm, setShowForm] = useState(false);
  const [estimate, setEstimate] = useState<number | null>(null);

  const handleGetEstimate = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call and get estimate
    setEstimate(68000); 
  };
  
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-AE', {
      style: 'currency',
      currency: 'AED',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <section ref={ref} className="py-20 bg-black">
      <div className="container mx-auto px-6 text-center">
        <p className="text-cyan-400 font-semibold tracking-wider">Step 4 of 7</p>
        <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-8">Trade-In Your Current Car</h2>
        
        <div className="max-w-4xl mx-auto">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
                <CarExchangeIcon />
                <p className="text-xl text-gray-300">Would you like to get an estimate for your current car?</p>
            </div>

          {!showForm && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setShowForm(true)}
                className="bg-sky-500 text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-sky-400 transition-all duration-300 shadow-lg hover:shadow-sky-500/50 transform hover:scale-105"
              >
                Yes, Trade My Car
              </button>
              <button onClick={onContinue} className="bg-transparent border-2 border-zinc-600 text-gray-300 font-bold py-3 px-8 rounded-lg text-lg hover:bg-zinc-800/50 transition-all duration-300 transform hover:scale-105">
                Continue Without Trade-In
              </button>
            </div>
          )}

          <div className={`transition-all duration-700 ease-in-out overflow-hidden ${showForm ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
            <form onSubmit={handleGetEstimate} className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-left bg-zinc-900 border border-zinc-800 p-8 rounded-lg mt-8">
                <input type="text" placeholder="Brand (e.g., Tesla)" required className="bg-zinc-800 border border-zinc-700 rounded-md px-4 py-3 focus:ring-2 focus:ring-sky-500 focus:outline-none transition-shadow" />
                <input type="text" placeholder="Model (e.g., Model 3)" required className="bg-zinc-800 border border-zinc-700 rounded-md px-4 py-3 focus:ring-2 focus:ring-sky-500 focus:outline-none transition-shadow" />
                <input type="number" placeholder="Year (e.g., 2021)" required className="bg-zinc-800 border border-zinc-700 rounded-md px-4 py-3 focus:ring-2 focus:ring-sky-500 focus:outline-none transition-shadow" />
                <input type="text" placeholder="Variant (e.g., Long Range)" required className="bg-zinc-800 border border-zinc-700 rounded-md px-4 py-3 focus:ring-2 focus:ring-sky-500 focus:outline-none transition-shadow" />
                <input type="number" placeholder="Mileage (KM)" required className="bg-zinc-800 border border-zinc-700 rounded-md px-4 py-3 focus:ring-2 focus:ring-sky-500 focus:outline-none transition-shadow" />
                <select required className="bg-zinc-800 border border-zinc-700 rounded-md px-4 py-3 focus:ring-2 focus:ring-sky-500 focus:outline-none transition-shadow">
                    <option value="">Condition</option>
                    <option value="excellent">Excellent</option>
                    <option value="good">Good</option>
                    <option value="fair">Fair</option>
                </select>
                <div className="md:col-span-2 flex justify-center mt-4">
                    <button type="submit" className="bg-teal-500 text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-teal-400 transition-all duration-300 transform hover:scale-105">
                        Get My Estimate
                    </button>
                </div>
            </form>
            
            {estimate && (
                 <div className="mt-8 bg-zinc-900 border border-sky-500/50 p-6 rounded-lg shadow-xl shadow-sky-500/10">
                    <p className="text-gray-300">Estimated Market Value (via EVAL Expert):</p>
                    <p className="text-4xl font-bold text-sky-400 mt-2 animate-glow">{formatPrice(estimate)}</p>
                    <button onClick={onContinue} className="mt-6 bg-sky-500 text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-sky-400 transition-all duration-300">
                        Continue to Finance
                    </button>
                 </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
});

export default TradeInSection;