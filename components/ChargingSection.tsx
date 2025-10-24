import React from 'react';

const ChargingSection = React.forwardRef<HTMLElement>((props, ref) => {
  return (
    <section ref={ref} className="py-20 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
            <p className="text-cyan-400 font-semibold tracking-wider">Step 3 of 7</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-2">Charging</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="rounded-lg overflow-hidden">
            <img src="https://picsum.photos/seed/zeekr-charging/1000/800" alt="Zeekr charging at home" className="w-full h-full object-cover" />
          </div>
          <div className="text-left">
            <h3 className="text-3xl font-bold text-white mb-4">Charge Anywhere, Anytime.</h3>
            <p className="text-gray-300 mb-6">
              With our intelligent home charging solutions, you can wake up to a full battery every day.
              The Zeekr Wall Connector offers fast charging speeds (up to 11.5 kW) to get you back on the road quicker.
              A full charge can be completed in as little as 6-8 hours.
            </p>
            <button className="bg-transparent border-2 border-teal-400 text-teal-400 font-bold py-3 px-6 rounded-lg hover:bg-teal-400/20 transition-all duration-300">
              Learn More About Zeekr Charging
            </button>
          </div>
        </div>
      </div>
    </section>
  );
});

export default ChargingSection;