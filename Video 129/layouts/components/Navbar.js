import React from 'react';

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center p-4 bg-gray-800 text-white">
      <div className="text-xl font-bold">Sam D2 ki website</div>
      <ul className="flex space-x-6">
        <li><a href="#home" className="hover:text-orange-500">Home</a></li>
        <li><a href="#about" className="hover:text-orange-500">About</a></li>
        <li><a href="#services" className="hover:text-orange-500">Services</a></li>
        <li><a href="#contact" className="hover:text-orange-500">Contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
