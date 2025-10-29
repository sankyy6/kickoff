import React from 'react';

const ratingsData = [
  { stars: 5, percentage: 60 },
  { stars: 4, percentage: 25 },
  { stars: 3, percentage: 10 },
  { stars: 2, percentage: 3 },
  { stars: 1, percentage: 2 },
];

const Ratings = () => {
  return (
    <div className="px-4 pt-6 pb-2">
      <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">What Players Say</h3>
      <div className="flex flex-wrap gap-x-8 gap-y-6 p-4 rounded-xl bg-background-light dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="flex flex-col gap-2">
          <p className="text-gray-900 dark:text-gray-100 text-4xl font-black leading-tight tracking-tighter">4.5</p>
          <div className="flex gap-0.5">
            <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <span className="material-symbols-outlined text-primary">star_half</span>
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-base font-normal leading-normal">123 reviews</p>
        </div>
        <div className="grid min-w-[200px] max-w-[400px] flex-1 grid-cols-[20px_1fr_40px] items-center gap-y-3">
          {ratingsData.map(({ stars, percentage }) => (
            <React.Fragment key={stars}>
              <p className="text-gray-800 dark:text-gray-300 text-sm font-normal leading-normal">{stars}</p>
              <div className="flex h-2 flex-1 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-600">
                <div className="rounded-full bg-primary" style={{ width: `${percentage}%` }}></div>
              </div>
              <p className="text-gray-500 dark:text-gray-400 text-sm font-normal leading-normal text-right">{percentage}%</p>
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Ratings;