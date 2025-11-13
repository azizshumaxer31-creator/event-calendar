
import React from 'react';
import { useAppContext } from '../context/AppContext';
import { CATEGORIES } from '../constants';

const Sidebar = () => {
  const { activeCategories, toggleCategory, openModal } = useAppContext();

  return (
    <aside className="w-48 md:w-64 p-4 border-r border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hidden lg:block transition-colors duration-300">
        <button 
           onClick={() => openModal(null, undefined)}
           className="w-full flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 mb-6"
         >
           Create Event
         </button>
      <h3 className="text-lg font-semibold mb-4">Categories</h3>
      <div className="space-y-3">
        {CATEGORIES.map((category) => (
          <div key={category.slug} className="flex items-center">
            <input
              id={`category-${category.slug}`}
              type="checkbox"
              checked={activeCategories.includes(category.slug)}
              onChange={() => toggleCategory(category.slug)}
              className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
            />
            <label
              htmlFor={`category-${category.slug}`}
              className="ml-3 flex items-center text-sm cursor-pointer"
            >
              <span className={`w-3 h-3 rounded-full mr-2 ${category.color}`}></span>
              {category.label}
            </label>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
