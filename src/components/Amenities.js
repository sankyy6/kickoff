import React from 'react';

const amenities = [
  { name: 'Floodlights', icon: 'lightbulb' },
  { name: 'Changing Rooms', icon: 'checkroom' },
  { name: 'Parking', icon: 'local_parking' },
  { name: 'Water Cooler', icon: 'water_drop' },
  { name: 'Equipment', icon: 'sports_soccer' },
  { name: 'Free Wi-Fi', icon: 'wifi' },
];

const Amenities = () => {
  return (
    <div className="px-4 pt-6 pb-2">
      <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">Amenities</h3>
      <div className="grid grid-cols-3 gap-4 text-center">
        {amenities.map((amenity) => (
          <div key={amenity.name} className="flex flex-col items-center gap-2 p-2 rounded-lg bg-background-light dark:bg-background-dark shadow-sm border border-gray-200 dark:border-gray-700">
            <span className="material-symbols-outlined text-primary">{amenity.icon}</span>
            <p className="text-sm text-gray-700 dark:text-gray-300">{amenity.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Amenities;