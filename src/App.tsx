import React, { useState, useEffect } from 'react';
import { Calculator, Sparkles, Moon, Sun, RefreshCw, Heart } from 'lucide-react';
import { Currency, CURRENCIES, CalculationHistoryItem } from './types';
import { calculateTip } from './utils/calculator';
import { BillInput } from './components/BillInput';
import { TipSlider } from './components/TipSlider';
import { PeopleSplitter } from './components/PeopleSplitter';
import { SummaryCard } from './components/SummaryCard';
import { HistoryList } from './components/HistoryList';

export default function App() {
  const [billAmount, setBillAmount] = useState<number>(0);
  const [tipPercentage, setTipPercentage] = useState<number>(18);
  const [peopleCount, setPeopleCount] = useState<number>(1);
  const [taxPercentage, setTaxPercentage] = useState<number>(0);
  const [roundUpPerPerson, setRoundUpPerPerson] = useState<boolean>(false);
  const [roundUpTotal, setRoundUpTotal] = useState<boolean>(false);
  const [currency, setCurrency] = useState<Currency>(CURRENCIES[0]);
  
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [history, setHistory] = useState<CalculationHistoryItem[]>(() => {
    try {
      const saved = localStorage.getItem('tip_calculator_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Sync theme class with body element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Persist history in localStorage
  useEffect(() => {
    try {
      localStorage.setItem('tip_calculator_history', JSON.stringify(history));
    } catch {
      // ignore
    }
  }, [history]);

  // Toggle rounding logic mutual exclusion
  const handleToggleRoundUpPerPerson = () => {
    setRoundUpPerPerson((prev) => {
      if (!prev) setRoundUpTotal(false);
      return !prev;
    });
  };

  const handleToggleRoundUpTotal = () => {
    setRoundUpTotal((prev) => {
      if (!prev) setRoundUpPerPerson(false);
      return !prev;
    });
  };

  // Perform calculation
  const result = calculateTip(
    billAmount,
    tipPercentage,
    peopleCount,
    taxPercentage,
    roundUpPerPerson,
    roundUpTotal
  );

  const handleReset = () => {
    setBillAmount(0);
    setTipPercentage(18);
    setPeopleCount(1);
    setTaxPercentage(0);
    setRoundUpPerPerson(false);
    setRoundUpTotal(false);
  };

  const handleSaveHistory = () => {
    if (result.billAmount <= 0) return;
    const newItem: CalculationHistoryItem = {
      id: Date.now().toString(),
      timestamp: Date.now(),
      billAmount: result.billAmount,
      tipPercentage: result.tipPercentage,
      peopleCount: result.peopleCount,
      totalPerPerson: result.totalPerPerson,
      totalAmount: result.totalAmount,
      currencySymbol: currency.symbol,
    };

    setHistory((prev) => [newItem, ...prev.slice(0, 19)]);
  };

  const handleSelectHistoryItem = (item: CalculationHistoryItem) => {
    setBillAmount(item.billAmount);
    setTipPercentage(item.tipPercentage);
    setPeopleCount(item.peopleCount);
    // Find matching currency if symbol matches
    const matchedCurr = CURRENCIES.find((c) => c.symbol === item.currencySymbol);
    if (matchedCurr) setCurrency(matchedCurr);
  };

  const handleClearHistory = () => {
    setHistory([]);
  };

  const handleDeleteHistoryItem = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200">
      <div className="max-w-5xl mx-auto px-4 py-8 sm:py-12">
        {/* Header */}
        <header className="flex items-center justify-between pb-8 border-b border-slate-200/80 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/30">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                Tip Calculator
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                Sleek, fast & fair bill splitting with interactive tip controls
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              id="theme-toggle-button"
              className="p-2.5 rounded-2xl bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition shadow-sm"
              title="Toggle theme"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            </button>
          </div>
        </header>

        {/* Main Content Grid */}
        <main className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
          {/* Controls Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-[32px] sm:rounded-[40px] p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-2xl space-y-6">
              {/* Step 1: Bill Input */}
              <BillInput
                billAmount={billAmount}
                onBillChange={setBillAmount}
                currency={currency}
                onCurrencyChange={setCurrency}
                taxPercentage={taxPercentage}
                onTaxChange={setTaxPercentage}
                onReset={handleReset}
              />

              <hr className="border-slate-100 dark:border-slate-800" />

              {/* Step 2: Tip Percentage Slider */}
              <TipSlider
                tipPercentage={tipPercentage}
                onChange={setTipPercentage}
              />

              <hr className="border-slate-100 dark:border-slate-800" />

              {/* Step 3: Splitter */}
              <PeopleSplitter
                peopleCount={peopleCount}
                onChange={setPeopleCount}
              />
            </div>

            {/* History Section */}
            <div className="bg-white dark:bg-slate-900 rounded-[32px] sm:rounded-[40px] p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-xl">
              <HistoryList
                history={history}
                onSelect={handleSelectHistoryItem}
                onClear={handleClearHistory}
                onDeleteOne={handleDeleteHistoryItem}
              />
            </div>
          </div>

          {/* Results Summary Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="sticky top-8">
              <SummaryCard
                result={result}
                currency={currency}
                onToggleRoundUpPerPerson={handleToggleRoundUpPerPerson}
                onToggleRoundUpTotal={handleToggleRoundUpTotal}
                onSaveHistory={handleSaveHistory}
              />
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="mt-12 text-center text-slate-400 dark:text-slate-500 text-xs font-medium flex items-center justify-center gap-2">
          <span>Tip calculated based on bill subtotal & custom gratuity</span>
        </footer>
      </div>
    </div>
  );
}
