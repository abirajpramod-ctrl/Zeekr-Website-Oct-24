import React, { useState } from 'react';
import { PRE_OWNED_CARS } from '../constants';

interface PreOwnedPageProps {
    onBack: () => void;
}

const PreOwnedPage: React.FC<PreOwnedPageProps> = ({ onBack }) => {
    // In a real app, filters would be dynamic state
    // const [filters, setFilters] = useState({...});

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0,
        }).format(price);
    };

    return (
        <section className="min-h-screen bg-black text-white py-20 px-4 sm:px-6 lg:px-8">
            <div className="container mx-auto">
                <div className="relative rounded-lg overflow-hidden mb-12 h-64 flex items-center justify-center text-center p-4 bg-zinc-900">
                     <img src="https://picsum.photos/seed/preowned-banner/1600/400" className="absolute inset-0 w-full h-full object-cover opacity-30" />
                     <div className="relative z-10">
                        <h1 className="text-4xl md:text-5xl font-bold">Certified Pre-Owned Zeekr</h1>
                        <p className="text-lg text-gray-300 mt-2">Performance and peace of mind, guaranteed.</p>
                     </div>
                </div>
                
                {/* Filters */}
                <div className="bg-zinc-900/80 backdrop-blur-md border border-zinc-800 rounded-lg p-4 grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <select className="bg-zinc-800 border border-zinc-700 rounded-md px-4 py-3 focus:ring-2 focus:ring-sky-500 focus:outline-none">
                        <option>All Models</option>
                        <option>Zeekr 001</option>
                        <option>Zeekr 7X</option>
                        <option>Zeekr X</option>
                    </select>
                     <select className="bg-zinc-800 border border-zinc-700 rounded-md px-4 py-3 focus:ring-2 focus:ring-sky-500 focus:outline-none">
                        <option>Any Year</option>
                        <option>2024</option>
                        <option>2023</option>
                    </select>
                     <select className="bg-zinc-800 border border-zinc-700 rounded-md px-4 py-3 focus:ring-2 focus:ring-sky-500 focus:outline-none">
                        <option>Any Price</option>
                        <option>Under $50,000</option>
                        <option>$50,000 - $60,000</option>
                    </select>
                     <input type="text" placeholder="Filter by Mileage" className="bg-zinc-800 border border-zinc-700 rounded-md px-4 py-3 focus:ring-2 focus:ring-sky-500 focus:outline-none" />
                </div>
                
                {/* Inventory Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {PRE_OWNED_CARS.map(car => (
                        <div key={car.id} className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 flex flex-col">
                            <img src={car.image} alt={`${car.model} ${car.variant}`} className="w-full h-48 object-cover" />
                            <div className="p-6 flex flex-col flex-grow">
                                <h3 className="text-xl font-bold">{car.model} {car.year}</h3>
                                <p className="text-gray-400 text-sm mb-4">{car.variant}</p>
                                <div className="text-lg font-semibold text-sky-400 mb-4">{formatPrice(car.price)}</div>
                                <div className="text-sm text-gray-300 space-y-2 mb-6">
                                    <p><strong>Mileage:</strong> {car.mileage.toLocaleString()} km</p>
                                    <p><strong>Warranty:</strong> {car.warrantyLeft}</p>
                                </div>
                                <button className="mt-auto w-full bg-teal-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-teal-400 transition-colors">
                                    View Details
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                     <button onClick={onBack} className="text-sky-400 hover:underline">
                        &larr; Back to Configuration
                    </button>
                </div>
            </div>
        </section>
    );
};

export default PreOwnedPage;
