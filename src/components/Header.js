import React from 'react';

const Header = () => {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between bg-background-light/80 dark:bg-background-dark/80 p-4 backdrop-blur-sm">
      <button className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-gray-800 dark:text-gray-200">
        <span className="material-symbols-outlined">arrow_back</span>
      </button>
      <h2 className="flex-1 text-center text-lg font-bold leading-tight tracking-tight text-gray-900 dark:text-gray-100">Turf Details</h2>
      <button className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-gray-800 dark:text-gray-200">
        <span className="material-symbols-outlined">favorite_border</span>
      </button>
    </header>
  );
};

export default Header;