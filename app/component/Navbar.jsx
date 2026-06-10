import React from 'react'

function Navbar() {
  
    
       


  return (
    <div> 
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold">portfolio</h1>

        {/* Menu */}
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

        {/* Button */}
       
      </div>
    </nav>
    </div>

  );



    
  
}

export default Navbar
