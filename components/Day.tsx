
import React, { useMemo } from 'react';
import dayjs from 'dayjs';
import { useAppContext } from '../context/AppContext';
import { CATEGORIES } from '../constants';
import { IEvent } from '../types';

interface DayProps {
  day: dayjs.Dayjs;
}

const Day: React.FC<DayProps> = ({ day }) => {
  const { currentDate, openModal, filteredEvents } = useAppContext();
  const isToday = day.isSame(dayjs(), 'day');
  const isCurrentMonth = day.isSame(currentDate, 'month');

  const dayEvents = useMemo(() => {
    return filteredEvents
      .filter(event => dayjs(event.date).isSame(day, 'day'))
      .sort((a, b) => a.time.localeCompare(b.time));
  }, [filteredEvents, day]);

  const handleDayClick = () => {
    openModal(null, day);
  };

  const handleEventClick = (e: React.MouseEvent, event: IEvent) => {
    e.stopPropagation();
    openModal(event, day);
  };

  const getCategoryColor = (slug: string) => {
    return CATEGORIES.find(c => c.slug === slug)?.color || 'bg-gray-500';
  };

  return (
    <div 
      className={`relative flex flex-col p-1.5 min-h-[120px] md:min-h-[140px] cursor-pointer group transition-colors duration-200
        ${isCurrentMonth ? 'bg-white dark:bg-gray-800' : 'bg-gray-50 dark:bg-gray-800/50'}
        hover:bg-blue-50 dark:hover:bg-blue-900/20`}
      onClick={handleDayClick}
    >
      <div className="flex justify-end">
        <p className={`text-sm w-7 h-7 flex items-center justify-center rounded-full
          ${isToday ? 'bg-blue-600 text-white' : 'text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-300'}
          ${!isCurrentMonth ? 'text-gray-400 dark:text-gray-500' : ''}`}
        >
          {day.format('D')}
        </p>
      </div>
      <div className="flex-1 overflow-y-auto space-y-1 mt-1 pr-1">
        {dayEvents.map(event => (
          <div
            key={event.id}
            onClick={(e) => handleEventClick(e, event)}
            className={`p-1 rounded-md text-xs text-white truncate cursor-pointer hover:opacity-80 ${getCategoryColor(event.category)}`}
          >
            <span className="font-semibold">{event.time}</span> {event.title}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Day;
