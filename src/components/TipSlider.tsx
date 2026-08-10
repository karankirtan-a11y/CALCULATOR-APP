import React from 'react';
import { Minus, Plus, Sparkles } from 'lucide-react';
import { getTipRatingLabel } from '../utils/calculator';

interface TipSliderProps {
  tipPercentage: number;
  onChange: (value: number) => void;
}

const PRESETS = [5, 10, 15, 18, 20, 25, 30];

export const TipSlider: React.FC<TipSliderProps> = ({ tipPercentage, onChange }) => {
  const rating = getTipRatingLabel(tipPercentage);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    onChange(isNaN(val) ? 0 : val);
  };

  const adjustTip = (delta: number) => {
    const newValue = Math.min(100, Math.max(0, tipPercentage + delta));
    onChange(Math.round(newValue * 10) / 10);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-1">
        <label htmlFor="tip-slider-input" className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          Tip Percentage
        </label>
        
        <div className="flex items-center gap-2">
          {/* Rating Badge */}
          <div className={`px-2.5 py-0.5 rounded-full text-xs font-semibold flex items-center gap-1 transition-colors ${rating.colorClass}`}>
            <span>{rating.emoji}</span>
            <span>{rating.label}</span>
          </div>
          <span className="text-indigo-600 dark:text-indigo-400 font-bold text-lg font-mono">
            {tipPercentage}%
          </span>
        </div>
      </div>

      {/* Custom Slider Track */}
      <div className="relative pt-1 pb-1">
        <input
          type="range"
          min="0"
          max="50"
          step="1"
          value={tipPercentage}
          onChange={handleSliderChange}
          id="tip-slider-input"
          className="custom-slider"
        />

        {/* Min/Max indicators */}
        <div className="flex justify-between text-[11px] text-slate-400 font-bold px-0.5 mt-1">
          <span>0%</span>
          <span>15%</span>
          <span>25%</span>
          <span>50%</span>
        </div>
      </div>

      {/* Preset Chips & Fine Tune Buttons */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          <button
            type="button"
            onClick={() => adjustTip(-1)}
            disabled={tipPercentage <= 0}
            id="tip-minus-button"
            className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 disabled:opacity-30 disabled:cursor-not-allowed transition font-bold"
            title="Decrease 1%"
          >
            <Minus className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-1.5 flex-1 justify-between min-w-max">
            {PRESETS.map((preset) => {
              const isSelected = tipPercentage === preset;
              return (
                <button
                  key={preset}
                  type="button"
                  id={`tip-preset-${preset}`}
                  onClick={() => onChange(preset)}
                  className={`px-3 py-2 text-xs font-bold rounded-xl transition-all duration-150 ${
                    isSelected
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30 scale-105'
                      : 'bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {preset}%
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => adjustTip(1)}
            disabled={tipPercentage >= 100}
            id="tip-plus-button"
            className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 disabled:opacity-30 disabled:cursor-not-allowed transition font-bold"
            title="Increase 1%"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
