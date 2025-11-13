
import React from 'react';
import { useAppContext } from '../context/AppContext';
import ChevronLeftIcon from './icons/ChevronLeftIcon';
import ChevronRightIcon from './icons/ChevronRightIcon';
// Fix: Added dayjs import
import dayjs from 'dayjs';

const Header = () => {
  // Fix: Added openModal to destructuring
  const { currentDate, goToPrevMonth, goToNextMonth, goToToday, theme, toggleTheme, openModal } = useAppContext();

  return (
    <header className="flex items-center justify-between p-2 md:p-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 transition-colors duration-300">
      <div className="flex items-center space-x-2 md:space-x-4">
        <h1 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white">Event Calendar</h1>
        <button
          onClick={goToToday}
          className="px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded-md text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Today
        </button>
        <div className="flex items-center">
          <button onClick={goToPrevMonth} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
            <ChevronLeftIcon className="w-5 h-5" />
          </button>
          <button onClick={goToNextMonth} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
            <ChevronRightIcon className="w-5 h-5" />
          </button>
        </div>
        <h2 className="text-lg md:text-xl font-semibold w-32 md:w-40 text-center">
          {currentDate.format('MMMM YYYY')}
        </h2>
      </div>
      <div className="flex items-center space-x-4">
         <button 
           onClick={() => {
             const newEventDate = currentDate.isSame(dayjs(), 'day') ? dayjs() : currentDate.startOf('month');
             openModal(null, newEventDate);
           }}
           className="hidden sm:inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
         >
           Create Event
         </button>
        <div className="flex items-center">
          <span className="text-sm mr-2">{theme === 'light' ? '🌞' : '🌜'}</span>
          <button
            onClick={toggleTheme}
            className="relative inline-flex flex-shrink-0 h-6 w-11 border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 bg-gray-200 dark:bg-gray-700"
          >
            <span
              className={`${
                theme === 'dark' ? 'translate-x-5' : 'translate-x-0'
              } inline-block w-5 h-5 transform bg-white rounded-full transition-transform ease-in-out duration-200`}
            />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;