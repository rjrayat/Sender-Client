import React from 'react';

// Tomar assets folder theke image gulo eikhane import koro
import image1 from '../../../assets/Illustration.png';
import image3 from '../../../assets/vector.png';
import image2 from '../../../assets/Vector.png';

const Features = () => {
  const features = [
    {
      title: "Live Parcel Tracking",
      desc: "Stay updated in real-time with our live parcel tracking feature. From pick-up to delivery, monitor your shipment's journey and get instant status updates for complete peace of mind.",
      img: image1 // assets theke import kora img variable eikhane hobe
    },
    {
      title: "100% Safe Delivery",
      desc: "We ensure your parcels are handled with the utmost care and delivered securely to their destination. Our reliable process guarantees safe and damage-free delivery every time.",
      img: image3
    },
    {
      title: "24/7 Call Center Support",
      desc: "Our dedicated support team is available around the clock to assist you with any questions, updates, or delivery concerns—anytime you need us.",
      img:image2
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-12 flex flex-col gap-6">
      {features.map((feature, index) => (
        <div 
          key={index}
          className="bg-white rounded-[40px] p-8 md:p-14 flex flex-col md:flex-row items-center border border-gray-100 shadow-sm"
        >
          {/* Left Side: Image with dashed divider */}
          <div className="w-full md:w-1/3 flex justify-center items-center md:border-r md:border-dashed md:border-gray-300 md:pr-10 mb-8 md:mb-0">
            <img 
              src={feature.img} 
              alt={feature.title} 
              className="max-h-56 w-auto object-contain"
            />
          </div>

          {/* Right Side: Text Content */}
          <div className="w-full md:w-2/3 md:pl-12 text-left">
            <h3 className="text-2xl md:text-3xl font-bold text-[#0D2C30] mb-4">
              {feature.title}
            </h3>
            <p className="text-gray-500 text-sm md:text-base leading-relaxed">
              {feature.desc}
            </p>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Features;