import React from 'react';
import { Truck } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      title: "Booking Pick & Drop",
      desc: "From personal packages to business shipments — we deliver on time, every time.",
    },
    {
      title: "Cash On Delivery",
      desc: "From personal packages to business shipments — we deliver on time, every time.",
    },
    {
      title: "Delivery Hub",
      desc: "From personal packages to business shipments — we deliver on time, every time.",
    },
    {
      title: "Booking SME & Corporate",
      desc: "From personal packages to business shipments — we deliver on time, every time.",
    }
  ];

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto">
      {/* Section Title */}
      <h2 className="text-2xl font-bold text-[#0D2C30] mb-8">How it Works</h2>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step, index) => (
          <div 
            key={index} 
            className="bg-white p-8 rounded-4xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col items-start text-left"
          >
            {/* Icon Container */}
            <div className="mb-6 text-[#0D2C30]">
              <div className="relative">
                <Truck size={36} strokeWidth={1.5} />
                {/* Small location pin indicator like the design */}
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></div>
              </div>
            </div>

            {/* Content */}
            <h3 className="text-lg font-bold text-[#0D2C30] mb-3">
              {step.title}
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              {step.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;