import React from 'react';

interface FloatingNavProps {
  isVisible: boolean;
  currentStep: number;
}

const FloatingNav: React.FC<FloatingNavProps> = ({ isVisible, currentStep }) => {
  const getStepName = (step: number) => {
    switch(step) {
      case 1: return "Configure Your Zeekr";
      case 2: return "Zeekr Care";
      case 3: return "Charging Options";
      case 4: return "Trade-In";
      case 5: return "Finance & Leasing";
      case 6: return "Review & Share";
      case 7: return "Checkout";
      default: return "Configuration";
    }
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
      <div className="container mx-auto px-6 py-4 flex justify-between items-center bg-black/50 backdrop-blur-md border-b border-gray-800">
        <div className="text-2xl font-bold tracking-wider text-white">
          ZEEKR
        </div>
        <div className="text-gray-300">
          <span className="font-bold text-cyan-400">Step {currentStep} of 7</span> – {getStepName(currentStep)}
        </div>
      </div>
    </nav>
  );
};

export default FloatingNav;