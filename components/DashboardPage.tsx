import React from 'react';
import { UserIcon } from './IconComponents';

interface DashboardPageProps {
    onLogout: () => void;
}

const DashboardPage: React.FC<DashboardPageProps> = ({ onLogout }) => {
    const userName = "Abiraj";
    const applicationStatus = 2; // 0: None, 1: Trade-in, 2: Finance, 3: Delivery
    const statusSteps = ["Application Started", "Trade-In Pending", "Finance Approved", "Delivery Scheduled"];

    return (
        <section className="min-h-screen bg-black text-white py-20 px-4 sm:px-6 lg:px-8">
            <div className="container mx-auto">
                <div className="flex justify-between items-center mb-12">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold">Welcome back, {userName}</h1>
                        <p className="text-gray-400 mt-2">Here's an overview of your Zeekr journey.</p>
                    </div>
                    <button onClick={onLogout} className="flex items-center bg-zinc-800 hover:bg-zinc-700 font-semibold py-2 px-4 rounded-lg transition-colors">
                        <UserIcon /> Logout
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Saved Configurations Card */}
                    <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-xl p-8">
                        <h2 className="text-2xl font-bold mb-4">Saved Configurations</h2>
                        <div className="bg-zinc-800/50 p-4 rounded-lg flex items-center gap-6">
                            <img src="https://picsum.photos/seed/001blue/400/200" alt="Saved Zeekr 001" className="w-48 rounded-md" />
                            <div>
                                <h3 className="text-xl font-bold">Zeekr 001</h3>
                                <p className="text-gray-400">Electric Blue | Polar White Nappa Leather</p>
                                <button className="mt-2 text-sky-400 hover:underline">View Details</button>
                            </div>
                        </div>
                    </div>

                    {/* Quick Actions Card */}
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 flex flex-col justify-between">
                         <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
                         <div className="flex flex-col gap-3">
                             <button className="w-full text-left bg-zinc-800 hover:bg-zinc-700 font-semibold py-3 px-4 rounded-lg transition-colors">Book a Test Drive</button>
                             <button className="w-full text-left bg-zinc-800 hover:bg-zinc-700 font-semibold py-3 px-4 rounded-lg transition-colors">Contact Zeekr Advisor</button>
                             <button className="w-full text-left bg-zinc-800 hover:bg-zinc-700 font-semibold py-3 px-4 rounded-lg transition-colors">Visit a Showroom</button>
                         </div>
                    </div>

                    {/* Application Status Card */}
                    <div className="lg:col-span-3 bg-zinc-900 border border-zinc-800 rounded-xl p-8">
                        <h2 className="text-2xl font-bold mb-6">Application Status</h2>
                        <div className="w-full">
                            <div className="flex justify-between mb-2">
                                {statusSteps.map((step, index) => (
                                    <div key={step} className={`text-xs text-center flex-1 ${index <= applicationStatus ? 'text-sky-400' : 'text-gray-500'}`}>{step}</div>
                                ))}
                            </div>
                            <div className="relative h-2 bg-zinc-700 rounded-full">
                                <div className="absolute top-0 left-0 h-2 bg-sky-500 rounded-full" style={{ width: `${(applicationStatus / (statusSteps.length - 1)) * 100}%` }}></div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default DashboardPage;
