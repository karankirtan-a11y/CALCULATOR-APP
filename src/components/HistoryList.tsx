import React from 'react';
import { Clock, Trash2, ArrowUpRight, History } from 'lucide-react';
import { CalculationHistoryItem } from '../types';
import { formatCurrency } from '../utils/calculator';

interface HistoryListProps {
  history: CalculationHistoryItem[];
  onSelect: (item: CalculationHistoryItem) => void;
  onClear: () => void;
  onDeleteOne: (id: string) => void;
}

export const HistoryList: React.FC<HistoryListProps> = ({
  history,
  onSelect,
  onClear,
  onDeleteOne,
}) => {
  if (history.length === 0) {
    return (
      <div className="p-6 text-center text-slate-400 dark:text-slate-500 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 space-y-2">
        <Clock className="w-8 h-8 mx-auto text-slate-300 dark:text-slate-600" />
        <p className="text-xs font-semibold">No saved calculations yet</p>
        <p className="text-[11px] text-slate-400">
          Calculations you save will appear here for easy reference.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
          <History className="w-3.5 h-3.5" />
          Recent Calculations ({history.length})
        </h3>
        <button
          type="button"
          onClick={onClear}
          id="clear-all-history-button"
          className="text-xs font-medium text-rose-600 hover:text-rose-700 dark:text-rose-400 flex items-center gap-1 transition"
        >
          <Trash2 className="w-3 h-3" />
          Clear Log
        </button>
      </div>

      <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
        {history.map((item) => (
          <div
            key={item.id}
            className="p-3.5 rounded-2xl bg-white dark:bg-slate-800/80 border-2 border-slate-100 dark:border-slate-700/60 shadow-sm flex items-center justify-between hover:border-indigo-500/50 dark:hover:border-indigo-500/50 transition group"
          >
            <div
              className="flex-1 cursor-pointer"
              onClick={() => onSelect(item)}
              title="Click to reload this calculation"
            >
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900 dark:text-white font-mono text-sm">
                  {formatCurrency(item.billAmount, item.currencySymbol)}
                </span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800 dark:bg-indigo-950/80 dark:text-indigo-300 font-bold">
                  {item.tipPercentage}% tip
                </span>
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-2">
                <span>{item.peopleCount} {item.peopleCount === 1 ? 'person' : 'people'}</span>
                <span>•</span>
                <span className="font-bold text-indigo-600 dark:text-indigo-400 font-mono">
                  {formatCurrency(item.totalPerPerson, item.currencySymbol)} / person
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 pl-2">
              <button
                type="button"
                onClick={() => onSelect(item)}
                id={`reload-history-${item.id}`}
                className="p-2 rounded-xl text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
                title="Reload"
              >
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onDeleteOne(item.id)}
                id={`delete-history-${item.id}`}
                className="p-2 rounded-xl text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
                title="Delete"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
