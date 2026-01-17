import React from 'react';
import { Outlet } from 'react-router';
import Navbar from './Navbar';
import Footer from './Footer';


const RootLayout = () => {
  return (
    <div className="min-h-screen bg-[#F3F7FA] font-sans">
      {/* Navbar shob page er jonno fixed thakbe */}
      <header className="max-w-7xl mx-auto pt-4 px-4">
         <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
            <Navbar />
         </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        <Outlet></Outlet>
      </main>

      <footer>
        <Footer></Footer>
      </footer>
    </div>
  );
};

export default RootLayout;