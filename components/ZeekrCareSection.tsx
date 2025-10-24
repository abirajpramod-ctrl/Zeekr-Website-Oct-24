import React from 'react';
import { WarrantyIcon, ServicingIcon, RoadsideAssistanceIcon } from './IconComponents';

const careItems = [
    {
        icon: <WarrantyIcon />,
        title: "5-Year Warranty",
        description: "Comprehensive coverage for peace of mind on every journey."
    },
    {
        icon: <ServicingIcon />,
        title: "Free Servicing",
        description: "Enjoy complimentary scheduled maintenance for the first 3 years."
    },
    {
        icon: <RoadsideAssistanceIcon />,
        title: "24/7 Roadside Assistance",
        description: "Help is always a call away, anytime, anywhere."
    }
];

const ZeekrCareSection = React.forwardRef<HTMLElement>((props, ref) => {
    return (
        <section ref={ref} className="py-20 bg-zinc-900/50">
            <div className="container mx-auto px-6 text-center">
                <p className="text-cyan-400 font-semibold tracking-wider">Step 2 of 7</p>
                <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-12">Zeekr Care</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {careItems.map((item, index) => (
                        <div key={index} className="bg-zinc-900 p-8 rounded-lg border border-zinc-800 transform hover:-translate-y-2 transition-transform duration-300">
                            <div className="flex justify-center mb-4">{item.icon}</div>
                            <h3 className="text-2xl font-semibold mb-3 text-white">{item.title}</h3>
                            <p className="text-gray-400">{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
});

export default ZeekrCareSection;