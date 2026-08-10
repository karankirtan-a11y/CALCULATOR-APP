import React from 'react';
import { DollarSign, Percent, RotateCcw, Plus } from 'lucide-react';
import { Currency, CURRENCIES } from '../types';

interface BillInputProps {
  billAmount: number;
  onBillChange: (amount: number) => void;
  currency: Currency;
  onCurrencyChange: (currency: Currency) => void;
  taxPercentage: number;
  onTaxChange: (tax: number) => void;
  onReset: () => void;
}

const QUICK_ADD = [5, 10, 20, 50];

export const BillInput: React.FC<BillInputProps> = ({
  billAmount,
  onBillChange,
  currency,
  onCurrencyChange,
  taxPercentage,
  onTaxChange,
  onReset,
}) => {
  const [showTax, setShowTax] = React.useState<boolean>(taxPercentage > 0);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val === '') {
      onBillChange(0);
      return;
    }
    const num = parseFloat(val);
    if (!isNaN(num) && num >= 0) {
      onBillChange(num);
    }
  };

  const handleQuickAdd = (add: number) => {
    onBillChange(Math.round((billAmount + add) * 100) / 100);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-1">
        <label htmlFor="bill-amount-input" className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          Bill Amount
        </label>

        <div className="flex items-center gap-2">
          {/* Currency Select */}
          <select
            value={currency.code}
            onChange={(e) => {
              const found = CURRENCIES.find((c) => c.code === e.target.value);
              if (found) onCurrencyChange(found);
            }}
            id="currency-select"
            className="text-xs font-bold bg-slate-100 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl px-2.5 py-1 text-slate-700 dark:text-slate-300 focus:outline-none focus:border-indigo-500 cursor-pointer"
          >
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.symbol} ({c.code})
              </option>
            ))}
          </select>

          {/* Reset Button */}
          {billAmount > 0 && (
            <button
              type="button"
              onClick={onReset}
              id="bill-reset-button"
              className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
              title="Reset All"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Main Currency Input */}
      <div className="relative">
        <span className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 text-2xl font-bold select-none">
          {currency.symbol}
        </span>
        <input
          type="number"
          inputMode="decimal"
          step="0.01"
          min="0"
          placeholder="0.00"
          value={billAmount === 0 ? '' : billAmount}
          onChange={handleInputChange}
          id="bill-amount-input"
          className="w-full bg-slate-50 dark:bg-slate-800/80 border-2 border-slate-100 dark:border-slate-700/80 rounded-2xl py-4 pl-11 pr-5 text-3xl font-extrabold text-slate-800 dark:text-white focus:outline-none focus:border-indigo-500 transition-all font-mono"
        />
      </div>

      {/* Quick Addition Chips & Tax Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 px-1">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-xs text-slate-400 font-bold uppercase tracking-wider mr-1">Add:</span>
          {QUICK_ADD.map((add) => (
            <button
              key={add}
              type="button"
              id={`quick-add-${add}`}
              onClick={() => handleQuickAdd(add)}
              className="px-2.5 py-1 text-xs font-bold rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition flex items-center gap-0.5 border border-slate-200/50 dark:border-slate-700/50"
            >
              <Plus className="w-3 h-3 text-slate-400" />
              {currency.symbol}{add}
            </button>
          ))}
        </div>

        {/* Optional Tax Toggle */}
        <button
          type="button"
          id="toggle-tax-button"
          onClick={() => {
            if (showTax) {
              onTaxChange(0);
              setShowTax(false);
            } else {
              setShowTax(true);
            }
          }}
          className={`text-xs font-bold px-3 py-1 rounded-xl transition ${
            showTax
              ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800'
              : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          {showTax ? 'Tax Active' : '+ Sales Tax'}
        </button>
      </div>

      {/* Tax input field if enabled */}
      {showTax && (
        <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border-2 border-slate-100 dark:border-slate-700/50">
          <label htmlFor="tax-percentage-input" className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Sales Tax (%)
          </label>
          <div className="relative flex-1 max-w-[120px]">
            <input
              type="number"
              step="0.1"
              min="0"
              max="30"
              placeholder="0"
              value={taxPercentage === 0 ? '' : taxPercentage}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                onTaxChange(isNaN(val) ? 0 : val);
              }}
              id="tax-percentage-input"
              className="w-full px-3 py-1.5 text-sm font-bold rounded-xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:border-indigo-500"
            />
            <Percent className="w-3.5 h-3.5 absolute right-2.5 top-2.5 text-slate-400 pointer-events-none" />
          </div>
        </div>
      )}
    </div>
  );
};
