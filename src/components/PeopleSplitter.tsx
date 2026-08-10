import React from 'react';
import { Minus, Plus, Users, User } from 'lucide-react';

interface PeopleSplitterProps {
  peopleCount: number;
  onChange: (count: number) => void;
}

const QUICK_PEOPLE = [1, 2, 3, 4, 5, 6];

export const PeopleSplitter: React.FC<PeopleSplitterProps> = ({ peopleCount, onChange }) => {
  const handleCountChange = (newCount: number) => {
    const valid = Math.max(1, Math.min(100, newCount));
    onChange(valid);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-1">
        <label htmlFor="people-count-input" className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
          <Users className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
          Number of People
        </label>
        <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
          {peopleCount === 1 ? '1 Person' : `${peopleCount} People`}
        </span>
      </div>

      <div className="flex items-center gap-3">
        {/* Counter controls */}
        <div className="flex items-center flex-1 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border-2 border-slate-100 dark:border-slate-700/80 p-1">
          <button
            type="button"
            onClick={() => handleCountChange(peopleCount - 1)}
            disabled={peopleCount <= 1}
            id="people-decrement-button"
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-white dark:bg-slate-700 text-slate-500 dark:text-slate-300 shadow-sm border border-slate-200/60 dark:border-slate-600 disabled:opacity-30 disabled:cursor-not-allowed transition font-bold hover:bg-slate-100"
            title="Decrease people"
          >
            <Minus className="w-4 h-4" />
          </button>

          <div className="flex-1 text-center font-mono text-xl font-bold text-slate-800 dark:text-white flex items-center justify-center gap-1">
            <input
              type="number"
              min="1"
              max="100"
              value={peopleCount}
              onChange={(e) => {
                const val = parseInt(e.target.value, 10);
                if (!isNaN(val)) handleCountChange(val);
              }}
              id="people-count-input"
              className="w-12 text-center bg-transparent border-none focus:outline-none focus:ring-0 font-mono font-bold text-2xl text-slate-800 dark:text-white"
            />
          </div>

          <button
            type="button"
            onClick={() => handleCountChange(peopleCount + 1)}
            id="people-increment-button"
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-600/30 transition font-bold hover:bg-indigo-500"
            title="Increase people"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Quick selection presets */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar px-1">
        {QUICK_PEOPLE.map((num) => (
          <button
            key={num}
            type="button"
            id={`people-preset-${num}`}
            onClick={() => onChange(num)}
            className={`flex-1 py-1.5 text-xs font-bold rounded-xl transition-all ${
              peopleCount === num
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            {num} {num === 1 ? 'person' : 'p'}
          </button>
        ))}
      </div>
    </div>
  );
};
