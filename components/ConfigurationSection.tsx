import React, { useState, useEffect } from 'react';
import type { CarModel, ColorOption, InteriorOption, WheelOption } from '../types';

interface ConfigurationSectionProps {
  models: CarModel[];
  selectedModel: CarModel | null;
  onModelSelect: (model: CarModel) => void;
  selectedColor: ColorOption;
  onColorSelect: (color: ColorOption) => void;
  selectedInterior: InteriorOption;
  onInteriorSelect: (interior: InteriorOption) => void;
  selectedWheels: WheelOption;
  onWheelsSelect: (wheels: WheelOption) => void;
  totalPrice: number;
  onContinue: () => void;
}

const ModelViewer: React.FC<{ imageUrl: string }> = ({ imageUrl }) => {
  return (
    <div className="w-full h-64 md:h-96 lg:h-full bg-zinc-900 rounded-lg overflow-hidden sticky top-24">
      <img src={imageUrl} alt="Zeekr Model" className="w-full h-full object-cover transition-opacity duration-500" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
    </div>
  );
};

const ConfigurationSection: React.FC<ConfigurationSectionProps> = ({
  models,
  selectedModel,
  onModelSelect,
  selectedColor,
  onColorSelect,
  selectedInterior,
  onInteriorSelect,
  selectedWheels,
  onWheelsSelect,
  totalPrice,
  onContinue,
}) => {
  const [priceClass, setPriceClass] = useState('price-normal');

  useEffect(() => {
    setPriceClass('price-update');
    const timer = setTimeout(() => {
      setPriceClass('price-normal');
    }, 300);
    return () => clearTimeout(timer);
  }, [totalPrice]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <section id="configurator" className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="container mx-auto">
        <div className="text-center mb-12">
            <p className="text-cyan-400 font-semibold tracking-wider">Step 1 of 7</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-2">Configure Your Zeekr</h2>
        </div>

        {/* Model Selection */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {models.map(model => (
            <div
              key={model.id}
              onClick={() => onModelSelect(model)}
              className={`bg-zinc-900 rounded-lg p-6 border-2 cursor-pointer transition-all duration-300 ${selectedModel?.id === model.id ? 'border-sky-500 shadow-2xl shadow-sky-500/20' : 'border-zinc-700 hover:border-sky-600'}`}
            >
              <h3 className="text-2xl font-bold mb-2">{model.name}</h3>
              <p className="text-gray-400">Starting at {formatPrice(model.basePrice)}</p>
              <img src={model.baseImage} alt={model.name} className="mt-4 rounded-md aspect-video object-cover" />
            </div>
          ))}
        </div>

        {selectedModel && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Model Viewer */}
            <div className="lg:col-span-2">
              <ModelViewer imageUrl={selectedColor.image} />
            </div>

            {/* Configurator Sidebar */}
            <div className="flex flex-col gap-8">
              {/* Color Picker */}
              <div>
                <h4 className="text-xl font-semibold mb-3">Color</h4>
                <div className="flex gap-4">
                  {selectedModel.colors.map(color => (
                    <button key={color.name} onClick={() => onColorSelect(color)} className={`w-10 h-10 rounded-full border-2 transition-transform duration-200 transform hover:scale-110 ${selectedColor.name === color.name ? 'border-white' : 'border-transparent'}`} style={{ backgroundColor: color.hex }} title={color.name}></button>
                  ))}
                </div>
              </div>

              {/* Interior Selection */}
              <div>
                <h4 className="text-xl font-semibold mb-3">Interior</h4>
                <div className="flex flex-col gap-3">
                  {selectedModel.interiors.map(interior => (
                    <div key={interior.name} onClick={() => onInteriorSelect(interior)} className={`flex items-center gap-4 p-3 rounded-lg border-2 cursor-pointer transition-all ${selectedInterior.name === interior.name ? 'bg-zinc-700 border-sky-500' : 'bg-zinc-800 border-zinc-700 hover:border-zinc-600'}`}>
                      <div className="w-8 h-8 rounded-full" style={{backgroundColor: interior.swatch}}></div>
                      <div>
                        <p className="font-medium">{interior.name}</p>
                        <p className="text-sm text-gray-400">{interior.material}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Wheel Type Selector */}
              <div>
                <h4 className="text-xl font-semibold mb-3">Wheels</h4>
                <div className="flex gap-4">
                  {selectedModel.wheels.map(wheel => (
                    <div key={wheel.name} onClick={() => onWheelsSelect(wheel)} className={`p-2 rounded-lg border-2 cursor-pointer transition-all ${selectedWheels.name === wheel.name ? 'bg-zinc-700 border-sky-500' : 'bg-zinc-800 border-zinc-700 hover:border-zinc-600'}`}>
                      <img src={wheel.icon} alt={wheel.name} className="w-16 h-16 rounded-full" />
                      <p className="text-center text-xs mt-1">{wheel.name}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Floating CTA & Price */}
              <div className="sticky bottom-4 bg-black/50 backdrop-blur-md p-4 rounded-lg border border-zinc-800 flex items-center justify-between">
                <div>
                    <p className="text-gray-400 text-sm">Total Price</p>
                    <p className={`text-2xl font-bold text-white ${priceClass}`}>{formatPrice(totalPrice)}</p>
                </div>
                <button onClick={onContinue} className="bg-sky-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-sky-400 transition-colors duration-300">
                  Continue
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ConfigurationSection;