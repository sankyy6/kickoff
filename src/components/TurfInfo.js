import React from 'react';

const TurfInfo = () => {
  return (
    <div>
      <div className="px-4 pt-2 pb-1">
        <h1 className="text-gray-900 dark:text-gray-50 text-[32px] font-bold leading-tight tracking-tighter">Greenfield Sports Arena</h1>
        <div className="flex items-center gap-2 pt-2">
          <span className="material-symbols-outlined text-gray-500 dark:text-gray-400 text-[20px]">location_on</span>
          <p className="text-gray-600 dark:text-gray-400 text-base font-normal leading-normal">123 Victory Lane, Sportsville, 45678</p>
        </div>
      </div>
      <div className="px-4 pt-4 pb-2">
        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">About this turf</h3>
        <p className="text-gray-600 dark:text-gray-400 text-base font-normal leading-relaxed">Experience the best game of your life on our state-of-the-art 5G Astroturf. Perfect for 5-a-side football, our facility is well-maintained, professionally lit, and provides an excellent playing surface for both amateur and professional players.</p>
      </div>
    </div>
  );
};

export default TurfInfo;