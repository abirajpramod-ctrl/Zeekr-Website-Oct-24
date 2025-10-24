import React from 'react';
import { ScrollDownArrow } from './IconComponents';

interface HeroSectionProps {
  onConfigureClick: () => void;
  onPreOwnedClick: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onConfigureClick, onPreOwnedClick }) => {
  return (
    <section className="h-screen w-full relative flex flex-col items-center justify-center text-center text-white overflow-hidden">
      <div className="absolute inset-0 bg-cover bg-center z-0" style={{ backgroundImage: "url('https://picsum.photos/seed/zeekr-hero/1920/1080')" }}></div>
      <div className="absolute inset-0 bg-black/70 z-10"></div>
      <div className="relative z-20 flex flex-col items-center p-4">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-4 tracking-wide">
          Experience the Future of Electric Mobility.
        </h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mb-8">
          Configure, finance, and order your Zeekr completely online.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={onConfigureClick}
            className="bg-sky-500 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-sky-400 transition-all duration-300 shadow-lg hover:shadow-sky-500/50 transform hover:scale-105"
          >
            Configure Your Zeekr
          </button>
          <button
            onClick={onPreOwnedClick}
            className="bg-transparent border-2 border-teal-400 text-teal-400 font-bold py-3 px-8 rounded-full text-lg hover:bg-teal-400/20 transition-all duration-300 transform hover:scale-105"
          >
            Explore Pre-Owned
          </button>
        </div>
      </div>
      <div className="absolute bottom-10 z-20 flex flex-col items-center gap-2">
        <p className="text-sm text-gray-400 tracking-widest">Powered by Zeekr Innovation Lab.</p>
        <ScrollDownArrow />
      </div>
    </section>
  );
};

export default HeroSection;