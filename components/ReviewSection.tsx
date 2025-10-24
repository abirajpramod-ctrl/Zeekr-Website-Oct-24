import React from 'react';
import type { CarModel, ColorOption, InteriorOption, WheelOption } from '../types';
import { EmailIconSolid, PrintIcon, SaveIcon, CheckoutIcon } from './IconComponents';

interface ReviewSectionProps {
  configuration: {
    model: CarModel | null;
    color: ColorOption;
    interior: InteriorOption;
    wheels: WheelOption;
    totalPrice: number;
  };
  onSave: () => void;
  onCheckout: () => void;
}

const ReviewSection = React.forwardRef<HTMLElement, ReviewSectionProps>(({ configuration, onSave, onCheckout }, ref) => {
    const { model, color, interior, wheels, totalPrice } = configuration;

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
        }).format(price);
    };

    if (!model) {
        return <section ref={ref} className="py-20 bg-black text-center"><p>Please select a model to see the summary.</p></section>;
    }

    const estimatedDelivery = new Date();
    estimatedDelivery.setMonth(estimatedDelivery.getMonth() + 3);

  return (
    <section ref={ref} className="py-20 bg-black">
      <div className="container mx-auto px-6 text-center">
        <p className="text-cyan-400 font-semibold tracking-wider">Step 6 of 7</p>
        <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-12">Your Configuration Summary</h2>
        
        <div className="max-w-4xl mx-auto bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl shadow-sky-500/10 p-8 text-left">
            <div className="grid md:grid-cols-2 gap-8 items-center">
                <img src={color.image} alt={`${model.name} in ${color.name}`} className="w-full rounded-lg aspect-video object-cover" />
                <div>
                    <h3 className="text-3xl font-bold text-white">{model.name}</h3>
                    <p className="text-gray-400">Estimated Delivery: {estimatedDelivery.toLocaleString('default', { month: 'long', year: 'numeric' })}</p>
                </div>
            </div>

            <div className="border-t border-zinc-700 my-8"></div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 text-lg">
                <div className="bg-zinc-800/50 p-4 rounded-lg">
                    <p className="text-sm text-gray-400">Color</p>
                    <p className="font-semibold">{color.name}</p>
                </div>
                 <div className="bg-zinc-800/50 p-4 rounded-lg">
                    <p className="text-sm text-gray-400">Interior</p>
                    <p className="font-semibold">{interior.name} ({interior.material})</p>
                </div>
                 <div className="bg-zinc-800/50 p-4 rounded-lg">
                    <p className="text-sm text-gray-400">Wheels</p>
                    <p className="font-semibold">{wheels.name} - {wheels.size}"</p>
                </div>
                <div className="bg-zinc-800/50 p-4 rounded-lg">
                    <p className="text-sm text-gray-400">Trade-In</p>
                    <p className="font-semibold">AED 68,000 (Est.)</p>
                </div>
                <div className="bg-zinc-800/50 p-4 rounded-lg">
                    <p className="text-sm text-gray-400">Finance</p>
                    <p className="font-semibold">Bank Finance (36 mo.)</p>
                </div>
                <div className="bg-sky-900/50 border border-sky-500/50 p-4 rounded-lg col-span-full sm:col-span-1">
                    <p className="text-sm text-sky-300">Total Price</p>
                    <p className="font-bold text-2xl text-white">{formatPrice(totalPrice)}</p>
                </div>
            </div>
            
             <div className="border-t border-zinc-700 my-8"></div>
             
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                 <button className="flex items-center justify-center bg-zinc-800 hover:bg-zinc-700 font-semibold py-3 px-4 rounded-lg transition-colors"><EmailIconSolid /> Email</button>
                 <button className="flex items-center justify-center bg-zinc-800 hover:bg-zinc-700 font-semibold py-3 px-4 rounded-lg transition-colors"><PrintIcon /> Print</button>
                 <button onClick={onSave} className="flex items-center justify-center bg-zinc-800 hover:bg-zinc-700 font-semibold py-3 px-4 rounded-lg transition-colors"><SaveIcon /> Save</button>
                 <button onClick={onCheckout} className="flex items-center justify-center col-span-full md:col-span-2 bg-sky-500 hover:bg-sky-400 text-white font-bold py-3 px-6 rounded-lg transition-colors shadow-lg shadow-sky-500/20"><CheckoutIcon /> Proceed to Checkout</button>
             </div>
             <p className="text-center text-xs text-gray-500 mt-6">All your data is securely stored in your Zeekr account.</p>
        </div>
      </div>
    </section>
  );
});

export default ReviewSection;
