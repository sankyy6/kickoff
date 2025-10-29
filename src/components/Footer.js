import React from 'react';

const Footer = () => {
  return (
    <footer className="fixed bottom-0 left-0 right-0 z-10 bg-background-light/90 dark:bg-background-dark/90 p-4 backdrop-blur-sm border-t border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">Price per hour</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">$50.00</p>
        </div>
        <button className="flex items-center justify-center rounded-xl bg-primary px-8 py-4 text-base font-bold text-white shadow-lg transition-transform hover:scale-105">Book Now</button>
      </div>
    </footer>
  );
};

export default Footer;