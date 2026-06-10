import react from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-6">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        
        {/* Logo / Brand */}
        <h2 className="text-xl font-bold">ss</h2>

        {/* Navigation Links */}
        {/* <ul className=" mt-4 md:mt-0">
          <li>
            <a href="/" className="hover:text-gray-400 transition">
              Home
            </a>
          </li>
          <li>
            <a href="/about" className="hover:text-gray-400 transition">
              About
            </a>
          </li>
          <li>
            <a href="/services" className="hover:text-gray-400 transition">
              Services
            </a>
          </li>
          <li>
            <a href="/contact" className="hover:text-gray-400 transition">
              Contact
            </a>
          </li>
        </ul> */}
      </div>

      {/* Copyright */}
      <div className="text-center text-gray-400 mt-4 border-t border-gray-700 pt-4">
        © {new Date().getFullYear()} MyWebsite. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;