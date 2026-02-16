import React, { useState } from "react";
import { Link } from "react-router-dom";
import { GraduationCap, Menu, X } from "lucide-react";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
        <div className="flex justify-between items-center">
          
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <GraduationCap className="h-6 w-6 sm:h-8 sm:w-8 text-green-600" />
            <span className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">
              <span className="hidden sm:inline">The School Management</span>
              <span className="sm:hidden">School MS</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex space-x-6 xl:space-x-8">
            <Link to="/" className="text-gray-700 hover:text-green-600 transition">
              Home
            </Link>
            <a href="#features" className="text-gray-700 hover:text-green-600 transition">
              Features
            </a>
            <a href="#offerings" className="text-gray-700 hover:text-green-600 transition">
              Offerings
            </a>
            <Link to="/pricing" className="text-gray-700 hover:text-green-600 transition">
              Pricing
            </Link>
            <a href="#contact" className="text-gray-700 hover:text-green-600 transition">
              Contact
            </a>
          </div>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-gray-700 hover:text-green-600 transition">
              Login
            </button>
            <button className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition">
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700 hover:text-green-600"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3">
            <Link to="/" className="block py-2 text-gray-700 hover:text-green-600">
              Home
            </Link>
            <a href="#features" className="block py-2 text-gray-700 hover:text-green-600">
              Features
            </a>
            <a href="#offerings" className="block py-2 text-gray-700 hover:text-green-600">
              Offerings
            </a>
            <Link to="/pricing" className="block py-2 text-gray-700 hover:text-green-600">
              Pricing
            </Link>
            <a href="#contact" className="block py-2 text-gray-700 hover:text-green-600">
              Contact
            </a>

            <div className="pt-3 space-y-2">
              <button className="block w-full text-left text-gray-700 hover:text-green-600">
                Login
              </button>
              <button className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700">
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
