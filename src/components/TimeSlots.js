import React, { useState } from 'react';

const timeSlots = [
  { time: '09:00 AM', status: 'available' },
  { time: '10:00 AM', status: 'available' },
  { time: '11:00 AM', status: 'selected' },
  { time: '12:00 PM', status: 'booked' },
  { time: '01:00 PM', status: 'available' },
  { time: '02:00 PM', status: 'available' },
];

const TimeSlots = () => {
  const [selectedSlot, setSelectedSlot] = useState('11:00 AM');

  const getButtonClass = (status) => {
    switch (status) {
      case 'selected':
        return 'border-2 border-primary bg-primary/20 text-primary';
      case 'booked':
        return 'border border-gray-300 dark:border-gray-600 text-gray-300 dark:text-gray-600 cursor-not-allowed';
      default:
        return 'border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300';
    }
  };

  return (
    <div className="px-4 pt-4">
      <div className="grid grid-cols-3 gap-3">
        {timeSlots.map(({ time, status }) => (
          <button
            key={time}
            onClick={() => status === 'available' && setSelectedSlot(time)}
            className={`px-4 py-2 text-sm font-semibold rounded-full ${getButtonClass(
              selectedSlot === time ? 'selected' : status
            )}`}
            disabled={status === 'booked'}
          >
            {time}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TimeSlots;