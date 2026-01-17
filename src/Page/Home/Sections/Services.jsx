import React from 'react';

const OurServices = () => {
  const services = [
    {
      title: "Express & Standard Delivery",
      desc: "We deliver parcels within 24-72 hours in Dhaka, Chittagong, Sylhet, Khulna, and Rajshahi. Express delivery available in Dhaka within 4-6 hours from pick-up to drop-off.",
      highlight: false
    },
    {
      title: "Nationwide Delivery",
      desc: "We deliver parcels nationwide with home delivery in every district, ensuring your products reach customers within 48-72 hours.",
      highlight: true // Center card highlight hobe
    },
    {
      title: "Fulfillment Solution",
      desc: "We also offer customized service with inventory management support, online order processing, packaging, and after sales support.",
      highlight: false
    },
    {
      title: "Cash on Home Delivery",
      desc: "100% cash on delivery anywhere in Bangladesh with guaranteed safety of your product.",
      highlight: false
    },
    {
      title: "Corporate Service / Contract In Logistics",
      desc: "Customized corporate services which includes warehouse and inventory management support.",
      highlight: false
    },
    {
      title: "Parcel Return",
      desc: "Through our reverse logistics facility we allow end customers to return or exchange their products with online business merchants.",
      highlight: false
    }
  ];

  return (
    <section className="bg-[#062D2F] py-20 px-6 rounded-[50px] mx-4 my-10">
      <div className="max-w-7xl mx-auto text-center">
        {/* Header */}
        <h2 className="text-4xl font-bold text-white mb-4">Our Services</h2>
        <p className="text-gray-300 text-sm max-w-2xl mx-auto mb-16 leading-relaxed">
          Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. From personal packages to business shipments — we deliver on time, every time.
        </p>

        {/* Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className={`p-10 rounded-[40px] flex flex-col items-center text-center transition-transform hover:scale-105 ${
                service.highlight 
                ? 'bg-[#B4E35E] text-[#062D2F]' 
                : 'bg-white text-[#062D2F]'
              }`}
            >
              {/* Icon Placeholder */}
              <div className="w-20 h-20 mb-6 bg-[#F3F7FA] rounded-full flex items-center justify-center overflow-hidden">
                <img 
                   src="https://cdn-icons-png.flaticon.com/512/1048/1048329.png" 
                   alt="icon" 
                   className="w-12 h-12 opacity-80"
                />
              </div>

              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className={`text-sm leading-relaxed ${service.highlight ? 'text-gray-700' : 'text-gray-500'}`}>
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurServices;