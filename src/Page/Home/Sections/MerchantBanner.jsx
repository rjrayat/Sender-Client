import React from 'react';


 import satisfactionImg from '../../../assets//location-merchant.png';

const MerchantBanner = () => {
  return (
    <section className="px-4 py-10 max-w-7xl mx-auto">
      <div className="bg-[#062D2F] rounded-[40px] p-10 md:p-16 relative overflow-hidden flex flex-col md:flex-row items-center justify-between">
        
        {/* Text Content */}
        <div className="w-full md:w-1/2 z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-6">
            Merchant and Customer Satisfaction <br />
            is Our First Priority
          </h2>
          <p className="text-gray-300 text-sm md:text-base mb-10 max-w-md leading-relaxed">
            We offer the lowest delivery charge with the highest value along with 
            100% safety of your product. ZapShift courier delivers your parcels in every 
            corner of Bangladesh right on time.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <button className="bg-[#D1F171] hover:bg-[#c2e45a] text-gray-900 font-bold px-8 py-3.5 rounded-full transition-all">
              Become a Merchant
            </button>
            <button className="border border-white/30 text-white font-bold px-8 py-3.5 rounded-full hover:bg-white/10 transition-all">
              Earn with ZapShift Courier
            </button>
          </div>
        </div>

        {/* Illustration Section */}
        <div className="w-full md:w-1/2 mt-10 md:mt-0 flex justify-end">
          <img 
            src={satisfactionImg} // satisfactionImg variable eikhane hobe
            alt="Satisfaction Illustration" 
            className="max-h-75 w-auto object-contain opacity-80"
          />
        </div>

        {/* Background Decorative Glow (Optional) */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 blur-[100px] rounded-full"></div>
      </div>
    </section>
  );
};

export default MerchantBanner;