import React from 'react';
import Header from './components/Header';
import ImageCarousel from './components/ImageCarousel';
import TurfInfo from './components/TurfInfo';
import Amenities from './components/Amenities';
import BookingCalendar from './components/BookingCalendar';
import TimeSlots from './components/TimeSlots';
import Ratings from './components/Ratings';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-gray-800 dark:text-gray-200">
      <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
        <Header />
        <main className="pb-32">
          <ImageCarousel />
          <TurfInfo />
          <Amenities />
          <div className="px-4 pt-6 pb-2">
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">Select Date & Time</h3>
            <BookingCalendar />
            <TimeSlots />
          </div>
          <Ratings />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;