
import React, { useMemo } from 'react';
import dayjs from 'dayjs';
import { useAppContext } from '../context/AppContext';
import Day from './Day';

const Calendar = () => {
  const { currentDate } = useAppContext();

  const daysInMonth = useMemo(() => {
    const startOfMonth = currentDate.startOf('month');
    const endOfMonth = currentDate.endOf('month');
    const startDay = startOfMonth.day(); // 0 (Sun) to 6 (Sat)
    const endDay = endOfMonth.day();

    const days = [];

    // Days from previous month
    for (let i = startDay; i > 0; i--) {
      days.push(startOfMonth.subtract(i, 'day'));
    }

    // Days of current month
    for (let i = 1; i <= endOfMonth.date(); i++) {
      days.push(startOfMonth.date(i));
    }

    // Days from next month
    for (let i = 1; i < 7 - endDay; i++) {
      days.push(endOfMonth.add(i, 'day'));
    }
    
    return days;
  }, [currentDate]);

  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="flex-1 grid grid-cols-7 grid-rows-auto gap-px bg-gray-200 dark:bg-gray-700 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
      {weekdays.map(day => (
        <div key={day} className="py-2 text-center font-semibold text-sm text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-800">
          {day}
        </div>
      ))}
      {daysInMonth.map((day, index) => (
        <Day key={index} day={day} />
      ))}
    </div>
  );
};

export default Calendar;
