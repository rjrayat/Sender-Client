import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { ArrowUpRight } from 'lucide-react';

// Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

// Images import (tomar assets path onujayi check kore nio)
import banner1 from '../../../assets/banner1.png';
import banner2 from '../../../assets/banner2.png';
import banner3 from '../../../assets/banner3.png';

const Hero = () => {
  const banners = [banner1, banner2, banner3];

  return (
    <section className="relative w-full max-w-7xl mx-auto px-4 mt-6">
      <div className="relative overflow-hidden rounded-[40px]">
        {/* Swiper Carousel */}
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={0}
          slidesPerView={1}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          className="hero-swiper"
        >
          {banners.map((img, index) => (
            <SwiperSlide key={index}>
              <img 
                src={img} 
                alt={`Banner ${index + 1}`} 
                className="w-full h-auto object-cover min-h-100"
              />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Floating Buttons - Image er upor position kora */}
        <div className="absolute bottom-16 left-12 z-20 flex flex-wrap gap-4">
          {/* Track Your Parcel Button */}
          <button className="flex items-center gap-2 bg-[#D1F171] hover:bg-[#c2e45a] px-6 py-3 rounded-2xl font-bold text-gray-900 shadow-lg transition-all">
            Track Your Parcel
            <div className="bg-slate-800 p-1 rounded-full">
              <ArrowUpRight size={16} className="text-white" />
            </div>
          </button>

          {/* Be A Rider Button */}
          <button className="px-8 py-3 bg-white border border-gray-200 text-gray-800 font-bold rounded-2xl hover:bg-gray-50 shadow-md transition-all">
            Be A Rider
          </button>
        </div>
      </div>

      {/* Custom CSS for Pagination Dots (Optional - matching the design) */}
      <style jsx global>{`
        .hero-swiper .swiper-pagination {
          text-align: left !important;
          padding-left: 3rem !important;
          bottom: 2.5rem !important;
        }
        .hero-swiper .swiper-pagination-bullet {
          width: 25px;
          height: 4px;
          border-radius: 2px;
          background: #4DA3A8 !important;
          opacity: 0.3;
        }
        .hero-swiper .swiper-pagination-bullet-active {
          opacity: 1;
          width: 35px;
        }
      `}</style>
    </section>
  );
};

export default Hero;