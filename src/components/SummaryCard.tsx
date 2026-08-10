import React, { useState } from 'react';
import { Copy, Check, BookmarkPlus, ArrowUpCircle, Sparkles, Scale } from 'lucide-react';
import { CalculationResult, Currency } from '../types';
import { formatCurrency } from '../utils/calculator';

interface SummaryCardProps {
  result: CalculationResult;
  currency: Currency;
  onToggleRoundUpPerPerson: () => void;
  onToggleRoundUpTotal: () => void;
  onSaveHistory: () => void;
}

export const SummaryCard: React.FC<SummaryCardProps> = ({
  result,
  currency,
  onToggleRoundUpPerPerson,
  onToggleRoundUpTotal,
  onSaveHistory,
}) => {
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  const sym = currency.symbol;

  const handleCopy = async () => {
    const summaryText = `Tip Breakdown (${currency.code}):
Subtotal: ${formatCurrency(result.billAmount, sym)}
Tip (${result.tipPercentage}%): ${formatCurrency(result.tipAmount, sym)}
${result.taxAmount > 0 ? `Tax (${result.taxPercentage}%): ${formatCurrency(result.taxAmount, sym)}\n` : ''}Total Bill: ${formatCurrency(result.totalAmount, sym)}
-----------------------------
Split between ${result.peopleCount} ${result.peopleCount === 1 ? 'person' : 'people'}:
Total per person: ${formatCurrency(result.totalPerPerson, sym)} (Tip: ${formatCurrency(result.tipPerPerson, sym)})`;

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  const handleSave = () => {
    onSaveHistory();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="rounded-[32px] sm:rounded-[40px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col justify-between">
      {/* Indigo Hero Total Banner */}
      <div className="bg-indigo-600 dark:bg-indigo-700 p-8 sm:p-10 text-white text-center relative overflow-hidden">
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <p className="text-indigo-200 text-xs sm:text-sm font-semibold uppercase tracking-widest mb-2">
          {result.peopleCount > 1 ? 'Total Per Person' : 'Grand Total'}
        </p>
        <h1 className="text-5xl sm:text-6xl font-bold tracking-tight font-mono">
          {formatCurrency(result.totalPerPerson, sym)}
        </h1>
        <p className="text-indigo-100/90 mt-3 text-xs sm:text-sm font-medium">
          Including {result.tipPercentage}% gratuity {result.peopleCount > 1 ? `(${formatCurrency(result.tipPerPerson, sym)} tip/person)` : ''}
        </p>
      </div>

      {/* Breakdown Details */}
      <div className="p-6 sm:p-8 space-y-6">
        <div className="space-y-3 text-sm">
          <div className="flex justify-between items-center text-slate-600 dark:text-slate-300">
            <span className="font-medium text-slate-500 dark:text-slate-400">Bill Subtotal</span>
            <span className="font-mono font-semibold text-slate-800 dark:text-slate-100">{formatCurrency(result.billAmount, sym)}</span>
          </div>

          {result.taxAmount > 0 && (
            <div className="flex justify-between items-center text-slate-600 dark:text-slate-300">
              <span className="font-medium text-slate-500 dark:text-slate-400">Sales Tax ({result.taxPercentage}%)</span>
              <span className="font-mono font-semibold text-slate-800 dark:text-slate-100">{formatCurrency(result.taxAmount, sym)}</span>
            </div>
          )}

          <div className="flex justify-between items-center text-slate-600 dark:text-slate-300">
            <span className="font-medium text-slate-500 dark:text-slate-400">Tip Total ({result.tipPercentage}%)</span>
            <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">+{formatCurrency(result.tipAmount, sym)}</span>
          </div>

          {result.roundingAdjustment !== 0 && (
            <div className="flex justify-between items-center text-amber-600 dark:text-amber-400 text-xs font-medium">
              <span>Rounding Adjustment</span>
              <span className="font-mono">+{formatCurrency(result.roundingAdjustment, sym)}</span>
            </div>
          )}

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center font-bold text-slate-800 dark:text-white">
            <span className="text-sm uppercase tracking-wider text-slate-500 dark:text-slate-400">Total Bill</span>
            <span className="font-mono text-xl text-indigo-600 dark:text-indigo-400">{formatCurrency(result.totalAmount, sym)}</span>
          </div>
        </div>

        {/* Rounding Toggles */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
            Rounding Options
          </label>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              type="button"
              id="round-per-person-button"
              onClick={onToggleRoundUpPerPerson}
              className={`p-2.5 rounded-xl border-2 font-bold flex items-center justify-center gap-1.5 transition ${
                result.roundUpPerPerson
                  ? 'bg-indigo-50 border-indigo-500 text-indigo-700 dark:bg-indigo-950/60 dark:border-indigo-500 dark:text-indigo-300'
                  : 'bg-slate-50 border-slate-100 text-slate-600 dark:bg-slate-800/60 dark:border-slate-700/60 dark:text-slate-400 hover:border-slate-300'
              }`}
            >
              <ArrowUpCircle className="w-3.5 h-3.5" />
              Round Person
            </button>

            <button
              type="button"
              id="round-total-button"
              onClick={onToggleRoundUpTotal}
              className={`p-2.5 rounded-xl border-2 font-bold flex items-center justify-center gap-1.5 transition ${
                result.roundUpTotal
                  ? 'bg-indigo-50 border-indigo-500 text-indigo-700 dark:bg-indigo-950/60 dark:border-indigo-500 dark:text-indigo-300'
                  : 'bg-slate-50 border-slate-100 text-slate-600 dark:bg-slate-800/60 dark:border-slate-700/60 dark:text-slate-400 hover:border-slate-300'
              }`}
            >
              <Scale className="w-3.5 h-3.5" />
              Round Total
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          <button
            type="button"
            id="copy-breakdown-button"
            onClick={handleCopy}
            disabled={result.billAmount <= 0}
            className="py-3.5 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs flex items-center justify-center gap-2 transition disabled:opacity-40 disabled:cursor-not-allowed border border-slate-200 dark:border-slate-700"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy Split</span>
              </>
            )}
          </button>

          <button
            type="button"
            id="save-history-button"
            onClick={handleSave}
            disabled={result.billAmount <= 0}
            className="py-3.5 px-4 rounded-2xl bg-slate-900 hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition disabled:opacity-40 disabled:cursor-not-allowed shadow-lg hover:shadow-xl active:scale-[0.98]"
          >
            {saved ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Saved!</span>
              </>
            ) : (
              <>
                <BookmarkPlus className="w-4 h-4" />
                <span>Save Log</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
