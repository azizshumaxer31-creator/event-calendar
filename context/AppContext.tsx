
import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import dayjs from 'dayjs';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { IEvent } from '../types';

interface AppContextType {
  currentDate: dayjs.Dayjs;
  setCurrentDate: (date: dayjs.Dayjs) => void;
  goToNextMonth: () => void;
  goToPrevMonth: () => void;
  goToToday: () => void;
  
  theme: 'light' | 'dark';
  toggleTheme: () => void;

  events: IEvent[];
  addEvent: (event: IEvent) => void;
  updateEvent: (event: IEvent) => void;
  deleteEvent: (id: string) => void;
  
  isModalOpen: boolean;
  openModal: (event?: IEvent | null, date?: dayjs.Dayjs) => void;
  closeModal: () => void;
  selectedEvent: IEvent | null;
  selectedDate: dayjs.Dayjs | null;

  filteredEvents: IEvent[];
  activeCategories: string[];
  toggleCategory: (categorySlug: string) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentDate, setCurrentDate] = useState(dayjs());
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('theme', 'light');
  const [events, setEvents] = useLocalStorage<IEvent[]>('events', []);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<IEvent | null>(null);
  const [selectedDate, setSelectedDate] = useState<dayjs.Dayjs | null>(null);

  const [activeCategories, setActiveCategories] = useLocalStorage<string[]>('activeCategories', []);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove(theme === 'light' ? 'dark' : 'light');
    root.classList.add(theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  }, [setTheme]);

  const goToNextMonth = useCallback(() => setCurrentDate(currentDate.add(1, 'month')), [currentDate]);
  const goToPrevMonth = useCallback(() => setCurrentDate(currentDate.subtract(1, 'month')), [currentDate]);
  const goToToday = useCallback(() => setCurrentDate(dayjs()), []);

  const addEvent = useCallback((event: IEvent) => {
    setEvents(prev => [...prev, event]);
  }, [setEvents]);

  const updateEvent = useCallback((updatedEvent: IEvent) => {
    setEvents(prev => prev.map(event => event.id === updatedEvent.id ? updatedEvent : event));
  }, [setEvents]);

  const deleteEvent = useCallback((id: string) => {
    setEvents(prev => prev.filter(event => event.id !== id));
  }, [setEvents]);

  const openModal = useCallback((event: IEvent | null = null, date: dayjs.Dayjs | null = null) => {
    setSelectedEvent(event);
    setSelectedDate(date);
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedEvent(null);
    setSelectedDate(null);
  }, []);

  const toggleCategory = useCallback((categorySlug: string) => {
    setActiveCategories(prev => 
      prev.includes(categorySlug) 
        ? prev.filter(slug => slug !== categorySlug)
        : [...prev, categorySlug]
    );
  }, [setActiveCategories]);

  const filteredEvents = useMemo(() => {
    if (activeCategories.length === 0) {
      return events;
    }
    return events.filter(event => activeCategories.includes(event.category));
  }, [events, activeCategories]);

  const value = {
    currentDate,
    setCurrentDate,
    goToNextMonth,
    goToPrevMonth,
    goToToday,
    theme,
    toggleTheme,
    events,
    addEvent,
    updateEvent,
    deleteEvent,
    isModalOpen,
    openModal,
    closeModal,
    selectedEvent,
    selectedDate,
    filteredEvents,
    activeCategories,
    toggleCategory,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
