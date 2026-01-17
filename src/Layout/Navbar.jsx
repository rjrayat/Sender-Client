import React from 'react';
import { ArrowUpRight } from 'lucide-react'; // Arrow icon er jonno

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-10 py-4 bg-white border-b border-gray-100">
      {/* Logo Section */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-[#B4E35E] rounded-md flex items-center justify-center">
            {/* Hexagon shape can be done with a simple SVG or Icon */}
            <div className="w-4 h-4 bg-gray-800 rotate-45"></div>
        </div>
        <span className="text-2xl font-bold text-slate-800 tracking-tight">ZapShift</span>
      </div>

      {/* Navigation Links */}
      <ul className="hidden md:flex items-center gap-8 text-gray-500 font-medium text-sm">
        <li className="cursor-pointer hover:text-black">Services</li>
        <li className="cursor-pointer hover:text-black">Coverage</li>
        <li className="cursor-pointer hover:text-black">About Us</li>
        <li className="cursor-pointer hover:text-black">Pricing</li>
        <li className="cursor-pointer hover:text-black">Blog</li>
        <li className="cursor-pointer hover:text-black">Contact</li>
      </ul>

      {/* Action Buttons */}
      <div className="flex items-center gap-4">
        <button className="px-6 py-2.5 text-gray-700 font-semibold border border-gray-200 rounded-xl hover:bg-gray-50">
          Sign In
        </button>
        <button className="flex items-center gap-2 bg-[#D1F171] hover:bg-[#c2e45a] px-5 py-2.5 rounded-xl font-bold text-gray-900">
          Sign Up
          <div className="bg-slate-800 p-1 rounded-full">
             <ArrowUpRight size={14} className="text-white" />
          </div>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;