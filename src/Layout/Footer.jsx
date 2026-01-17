import React from 'react';
import { Linkedin, Twitter, Facebook, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#0A0A0A] text-white py-16 px-6 rounded-[40px] mt-10 mb-10 mx-4">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
        
        {/* Logo Section */}
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 bg-[#B4E35E] rounded-md flex items-center justify-center">
            <div className="w-4 h-4 bg-gray-800 rotate-45"></div>
          </div>
          <span className="text-2xl font-bold tracking-tight">ZapShift</span>
        </div>

        {/* Description */}
        <p className="text-gray-400 text-sm max-w-xl leading-relaxed mb-10">
          Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. 
          From personal packages to business shipments — we deliver on time, every time.
        </p>

        {/* Divider Line */}
        <div className="w-full border-t border-gray-800 border-dashed mb-8"></div>

        {/* Links */}
        <ul className="flex flex-wrap justify-center gap-8 text-gray-400 text-sm font-medium mb-10">
          <li className="hover:text-white cursor-pointer transition-colors">Services</li>
          <li className="hover:text-white cursor-pointer transition-colors">Coverage</li>
          <li className="hover:text-white cursor-pointer transition-colors">About Us</li>
          <li className="hover:text-white cursor-pointer transition-colors">Pricing</li>
          <li className="hover:text-white cursor-pointer transition-colors">Blog</li>
          <li className="hover:text-white cursor-pointer transition-colors">Contact</li>
        </ul>

        {/* Social Icons */}
        <div className="flex items-center gap-4">
          <a href="#" className="w-10 h-10 bg-[#0077B5] rounded-full flex items-center justify-center hover:opacity-80 transition-opacity">
            <Linkedin size={18} fill="white" />
          </a>
          <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:opacity-80 transition-opacity">
            <Twitter size={18} className="text-black" fill="black" />
          </a>
          <a href="#" className="w-10 h-10 bg-[#1877F2] rounded-full flex items-center justify-center hover:opacity-80 transition-opacity">
            <Facebook size={18} fill="white" />
          </a>
          <a href="#" className="w-10 h-10 bg-[#FF0000] rounded-full flex items-center justify-center hover:opacity-80 transition-opacity">
            <Youtube size={18} fill="white" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;