
import React from 'react';
import Calendar from './components/Calendar';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import { AppProvider } from './context/AppContext';
import EventModal from './components/EventModal';

function App() {
  return (
    <AppProvider>
      <div className="flex flex-col h-screen font-sans text-gray-900 dark:text-gray-100 transition-colors duration-300">
        <Header />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />
          <main className="flex-1 overflow-y-auto p-2 md:p-4 lg:p-6">
            <Calendar />
          </main>
        </div>
        <EventModal />
      </div>
    </AppProvider>
  );
}

export default App;
