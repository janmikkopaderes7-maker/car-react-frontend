import React from 'react';
import PrimaryButton from './primarybutton';

const Navbar = ({ handleOrder }) => {
  return (
    <nav
      className="
        w-full flex justify-between items-center px-6 py-4 
        lg:px-20 xl:px-32 bg-gradient-to-r from-black via-gray-900 to-blue-900 
        shadow-lg border-b border-blue-800 z-50
        fixed bottom-0 md:top-0 md:bottom-auto
      "
    >
      {/* Brand */}
      <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent tracking-wide drop-shadow-sm">
        Lambowww
      </h1>

      {/* Navigation Links */}
      <div className="hidden md:flex items-center space-x-8">
        <a
          href="#features"
          className="text-gray-300 hover:text-blue-400 transition-colors font-medium"
        >
          Features
        </a>
        <a
          href="#about"
          className="text-gray-300 hover:text-blue-400 transition-colors font-medium"
        >
          About
        </a>
        <a
          href="#contact"
          className="text-gray-300 hover:text-blue-400 transition-colors font-medium"
        >
          Contact
        </a>
      </div>

      {/* Button */}
      <div className="hidden md:block">
        <PrimaryButton text="Get Started" onClick={handleOrder} />
      </div>

      {/* Mobile Navbar (icons or simplified links) */}
      <div className="flex md:hidden justify-around items-center w-full text-sm">
        <a href="#features" className="text-gray-300 hover:text-blue-400 font-medium">Features</a>
        <a href="#about" className="text-gray-300 hover:text-blue-400 font-medium">About</a>
        <a href="#contact" className="text-gray-300 hover:text-blue-400 font-medium">Contact</a>
        <button
          onClick={handleOrder}
          className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-lg text-xs transition"
        >
          Start
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
