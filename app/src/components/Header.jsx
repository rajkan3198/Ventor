import React from "react";
import { FiMenu } from "react-icons/fi";
import { FaShoppingCart } from "react-icons/fa";

const Header = () => {
  return (
    <header className="bg-yellow-500 p-3 sticky top-0 z-50 shadow-md">
      <div className="max-w-6xl mx-auto flex items-center justify-between space-x-2">
        
        {/* Left: Logo */}
        <div className="flex items-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1828/1828884.png"
            alt="Logo"
            className="w-7 h-7 rounded"
          />
        </div>

        {/* Center: Search Bar */}
        <div className="flex-grow mx-2">
          <input
            type="text"
            placeholder="Search tools..."
            className="w-full px-4 py-2 bg-white/90 text-gray-800 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
        </div>

        {/* Right: Cart + Menu */}
        <div className="flex items-center space-x-4">
          <div className="relative">
            <FaShoppingCart className="text-black text-xl" />
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full px-1">
              0
            </span>
          </div>
          <button>
            <FiMenu className="text-2xl text-black" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
