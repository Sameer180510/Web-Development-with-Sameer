import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-4 mt-8">
      <div className="text-center">
        <p>&copy; 2025 Sam D2 ki website. All rights reserved.</p>
        <div className="mt-2">
          <a href="#privacy" className="hover:text-orange-500 mx-2">Privacy Policy</a>
          <a href="#terms" className="hover:text-orange-500 mx-2">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
