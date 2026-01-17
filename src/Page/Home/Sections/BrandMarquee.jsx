import React from 'react';
import { motion } from 'framer-motion';

const BrandMarquee = () => {
  const brands = [
    { name: "CASIO", url: "https://upload.wikimedia.org/wikipedia/commons/b/b5/Casio_logo.svg" },
    { name: "Amazon", url: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" },
    { name: "MOONSTAR", url: "https://upload.wikimedia.org/wikipedia/commons/2/23/Moonstar_logo.png" },
    { name: "ST R+", url: "https://cdn.worldvectorlogo.com/logos/star-plus-1.svg" },
    { name: "StartPeople", url: "https://cdn.worldvectorlogo.com/logos/start-people.svg" },
    { name: "Randstad", url: "https://cdn.worldvectorlogo.com/logos/randstad-1.svg" },
  ];

  // Infinite loop er jonno list-ke double kore nichi
  const marqueeVariants = {
    animate: {
      x: [0, -1035], // Eita brand list er width onujayi adjust hote pare
      transition: {
        x: {
          repeat: Infinity,
          repeatType: "loop",
          duration: 25,
          ease: "linear",
        },
      },
    },
  };

  return (
    <section className="py-20 bg-[#F3F7FA] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        {/* Title */}
        <h3 className="text-center text-[#0D2C30] text-xl font-bold mb-12">
          We've helped thousands of sales teams
        </h3>

        {/* Marquee Wrapper */}
        <div className="flex overflow-hidden relative">
          <motion.div
            className="flex gap-16 items-center whitespace-nowrap"
            variants={marqueeVariants}
            animate="animate"
          >
            {/* Prothom set logos */}
            {brands.map((brand, index) => (
              <img
                key={index}
                src={brand.url}
                alt={brand.name}
                className="h-8 md:h-10 object-contain grayscale hover:grayscale-0 transition-all cursor-pointer opacity-70 hover:opacity-100"
              />
            ))}
            {/* Dwitiyo set logos (duplicate for seamless loop) */}
            {brands.map((brand, index) => (
              <img
                key={`dup-${index}`}
                src={brand.url}
                alt={brand.name}
                className="h-8 md:h-10 object-contain grayscale hover:grayscale-0 transition-all cursor-pointer opacity-70 hover:opacity-100"
              />
            ))}
          </motion.div>
        </div>
      </div>
      
      {/* Bottom Dashed Border */}
      <div className="mt-16 border-t border-dashed border-gray-300 max-w-7xl mx-auto opacity-50"></div>
    </section>
  );
};

export default BrandMarquee;