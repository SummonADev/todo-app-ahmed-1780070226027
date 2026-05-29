import clsx from 'clsx';
import type { FilterType } from '@/types';

type FilterBarProps = {
  filter: FilterType;
  onFilterChange: (f: FilterType) => void;
};

const FILTERS: { value: FilterType; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

export default function FilterBar({ filter, onFilterChange }: FilterBarProps) {
  return (
    <div className="flex gap-2 mb-4 justify-center">
      {FILTERS.map((f) => (
        <button
          key={f.value}
          onClick={() => onFilterChange(f.value)}
          className={clsx(
            'px-4 py-1.5 rounded-full text-sm font-medium transition border',
            filter === f.value
              ? 'bg-indigo-600 text-white border-indigo-600 shadow'
              : 'bg-white text-gray-500 border-gray-200 hover:border-indigo-300 hover:text-indigo-600'
          )}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
