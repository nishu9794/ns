'use client'
import React, { useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold">Portfolio</h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6">
          <li>
            <a href="/" className="hover:text-gray-200">
              Home
            </a>
          </li>
          <li>
            <a href="/about" className="hover:text-gray-200">
              About
            </a>
          </li>
          <li>
            <a href="/services" className="hover:text-gray-200">
              Services
            </a>
          </li>
          <li>
            <a href="/contact" className="hover:text-gray-200">
              Contact
            </a>
          </li>
        </ul>

        {/* Mobile Button */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="md:hidden flex flex-col items-center bg-blue-700 py-4 space-y-4">
          <li>
            <a href="/" className="hover:text-gray-200">
              Home
            </a>
          </li>
          <li>
            <a href="/about" className="hover:text-gray-200">
              About
            </a>
          </li>
          <li>
            <a href="/services" className="hover:text-gray-200">
              Services
            </a>
          </li>
          <li>
            <a href="/contact" className="hover:text-gray-200">
              Contact
            </a>
          </li>
        </ul>
      )}
    </nav>
  );
}

export default Navbar;