import React, { useState, useMemo } from 'react';
import Modal from './Modal';

interface FinanceSectionProps {
  totalPrice: number;
  onContinue: () => void;
}

const FinanceSection = React.forwardRef<HTMLElement, FinanceSectionProps>(({ totalPrice, onContinue }, ref) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [downPaymentPercent, setDownPaymentPercent] = useState(20);
    const [tenureMonths, setTenureMonths] = useState(36);
    
    const [leaseTerm, setLeaseTerm] = useState(3);
    const [mileage, setMileage] = useState(25000);

    const downPaymentAmount = useMemo(() => (totalPrice * downPaymentPercent) / 100, [totalPrice, downPaymentPercent]);
    const loanAmount = useMemo(() => totalPrice - downPaymentAmount, [totalPrice, downPaymentAmount]);
    const monthlyEMI = useMemo(() => {
        if (tenureMonths === 0) return 0;
        // Simplified EMI calculation (interest rate approximation)
        const interestRate = 0.035; // 3.5%
        const totalInterest = loanAmount * interestRate * (tenureMonths / 12);
        return (loanAmount + totalInterest) / tenureMonths;
    }, [loanAmount, tenureMonths]);

    const leaseEstimate = useMemo(() => {
        // Simplified leasing calculation
        const base = 2500;
        const termMultiplier = 1 / leaseTerm;
        const mileageMultiplier = mileage / 20000;
        return base * termMultiplier * mileageMultiplier * 2.5;
    }, [leaseTerm, mileage])

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-AE', {
          style: 'currency',
          currency: 'AED',
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
        }).format(price);
    };


  return (
    <>
    <section ref={ref} className="py-20 bg-zinc-900/50">
      <div className="container mx-auto px-6 text-center">
        <p className="text-cyan-400 font-semibold tracking-wider">Step 5 of 7</p>
        <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-12">How would you like to purchase?</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto text-left">
            {/* Bank Finance Card */}
            <div className="bg-zinc-900 p-8 rounded-lg border border-zinc-800 flex flex-col">
                <h3 className="text-3xl font-bold mb-6">Bank Finance</h3>
                
                {/* Down Payment Slider */}
                <div className="mb-6">
                    <div className="flex justify-between items-baseline mb-2">
                        <label htmlFor="downpayment" className="font-semibold">Down Payment</label>
                        <span className="text-sky-400 font-bold text-lg">{downPaymentPercent}%</span>
                    </div>
                    <input type="range" id="downpayment" min="10" max="50" step="5" value={downPaymentPercent} onChange={e => setDownPaymentPercent(parseInt(e.target.value))} className="w-full h-2 bg-zinc-700 rounded-lg appearance-none cursor-pointer range-thumb" />
                    <p className="text-right text-gray-400 mt-1">{formatPrice(downPaymentAmount)}</p>
                </div>
                
                {/* Tenure Dropdown */}
                 <div className="mb-8">
                    <label htmlFor="tenure" className="block font-semibold mb-2">Tenure</label>
                    <select id="tenure" value={tenureMonths} onChange={e => setTenureMonths(parseInt(e.target.value))} className="w-full bg-zinc-800 border border-zinc-700 rounded-md px-4 py-3 focus:ring-2 focus:ring-sky-500 focus:outline-none transition-shadow">
                        <option value="12">12 months</option>
                        <option value="24">24 months</option>
                        <option value="36">36 months</option>
                        <option value="48">48 months</option>
                        <option value="60">60 months</option>
                    </select>
                </div>

                <div className="mt-auto text-center bg-black/30 p-4 rounded-lg">
                    <p className="text-gray-400">Estimated Monthly EMI</p>
                    <p className="text-3xl font-bold text-sky-400 animate-glow">{formatPrice(monthlyEMI)}</p>
                </div>
            </div>

            {/* Shift Leasing Card */}
            <div className="bg-zinc-900 p-8 rounded-lg border border-zinc-800 flex flex-col">
                <h3 className="text-3xl font-bold mb-6">Shift Leasing</h3>
                <div className="mb-6">
                    <label htmlFor="lease-term" className="block font-semibold mb-2">Lease Term</label>
                    <select id="lease-term" value={leaseTerm} onChange={e => setLeaseTerm(parseInt(e.target.value))} className="w-full bg-zinc-800 border border-zinc-700 rounded-md px-4 py-3 focus:ring-2 focus:ring-sky-500 focus:outline-none transition-shadow">
                        <option value="1">1 Year</option>
                        <option value="2">2 Years</option>
                        <option value="3">3 Years</option>
                        <option value="4">4 Years</option>
                        <option value="5">5 Years</option>
                    </select>
                </div>
                <div className="mb-8">
                    <label htmlFor="mileage" className="block font-semibold mb-2">Annual Mileage Limit</label>
                    <select id="mileage" value={mileage} onChange={e => setMileage(parseInt(e.target.value))} className="w-full bg-zinc-800 border border-zinc-700 rounded-md px-4 py-3 focus:ring-2 focus:ring-sky-500 focus:outline-none transition-shadow">
                        <option value="20000">20,000 km</option>
                        <option value="25000">25,000 km</option>
                        <option value="30000">30,000 km</option>
                    </select>
                </div>

                 <div className="mt-auto text-center bg-black/30 p-4 rounded-lg">
                    <p className="text-gray-400">Estimated Monthly Lease</p>
                    <p className="text-3xl font-bold text-sky-400 animate-glow">{formatPrice(leaseEstimate)}</p>
                </div>
            </div>
        </div>

        <div className="mt-12 max-w-6xl mx-auto">
             <div className="flex justify-between items-center bg-zinc-900 border border-zinc-700 p-4 rounded-lg">
                <div>
                    <span className="text-orange-500 font-bold text-sm bg-orange-500/20 px-2 py-1 rounded">Only 2 Units Left!</span>
                    <p className="text-2xl font-bold text-white mt-1">{formatPrice(totalPrice)}</p>
                </div>
                <div className="flex gap-4">
                    <button onClick={() => setIsModalOpen(true)} className="bg-transparent border-2 border-zinc-600 text-gray-300 font-bold py-3 px-6 rounded-lg hover:bg-zinc-800/50 transition-all duration-300">
                      Save for Later
                    </button>
                    <button onClick={onContinue} className="bg-sky-500 text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-sky-400 transition-all duration-300 shadow-lg hover:shadow-sky-500/50">
                      Review Order
                    </button>
                </div>
             </div>
        </div>
      </div>
    </section>
    <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    <style>{`
        .range-thumb::-webkit-slider-thumb {
            -webkit-appearance: none;
            appearance: none;
            width: 20px;
            height: 20px;
            background: #0ea5e9;
            cursor: pointer;
            border-radius: 50%;
        }
        .range-thumb::-moz-range-thumb {
            width: 20px;
            height: 20px;
            background: #0ea5e9;
            cursor: pointer;
            border-radius: 50%;
        }
    `}</style>
    </>
  );
});

export default FinanceSection;