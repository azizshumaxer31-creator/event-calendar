
export interface IEvent {
  id: string;
  title: string;
  date: string; // ISO string for date
  time: string; // HH:mm format
  description: string;
  category: string; // slug of the category
  location: string;
}

export interface Category {
  slug: string;
  label: string;
  color: string; // Tailwind color class e.g., 'bg-blue-500'
}
