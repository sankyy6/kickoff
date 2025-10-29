import React, { useState } from 'react';

const BookingCalendar = () => {
  const [selectedDate, setSelectedDate] = useState(10);

  const dates = [
    null, null, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
    18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31,
  ];

  return (
    <div className="p-4 rounded-xl bg-background-light dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <button className="text-gray-600 dark:text-gray-300"><span className="material-symbols-outlined">chevron_left</span></button>
        <h4 className="font-semibold text-gray-800 dark:text-gray-200">October 2024</h4>
        <button className="text-gray-600 dark:text-gray-300"><span className="material-symbols-outlined">chevron_right</span></button>
      </div>
      <div className="grid grid-cols-7 gap-2 text-center text-sm">
        <div className="text-gray-400">Su</div>
        <div className="text-gray-400">Mo</div>
        <div className="text-gray-400">Tu</div>
        <div className="text-gray-400">We</div>
        <div className="text-gray-400">Th</div>
        <div className="text-gray-400">Fr</div>
        <div className="text-gray-400">Sa</div>
        {dates.map((date, index) => (
          <div
            key={index}
            onClick={() => date && setSelectedDate(date)}
            className={`p-1.5 w-8 h-8 mx-auto flex items-center justify-center cursor-pointer ${
              date === selectedDate
                ? 'bg-primary text-white rounded-full'
                : date
                ? 'text-gray-800 dark:text-gray-200'
                : 'text-gray-300 dark:text-gray-600'
            }`}
          >
            {date}
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookingCalendar;