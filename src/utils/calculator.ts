import { CalculationResult, Currency } from '../types';

export function calculateTip(
  billAmount: number,
  tipPercentage: number,
  peopleCount: number,
  taxPercentage: number = 0,
  roundUpPerPerson: boolean = false,
  roundUpTotal: boolean = false
): CalculationResult {
  const safeBill = Math.max(0, isNaN(billAmount) ? 0 : billAmount);
  const safeTipPct = Math.max(0, isNaN(tipPercentage) ? 0 : tipPercentage);
  const safePeople = Math.max(1, isNaN(peopleCount) ? 1 : Math.round(peopleCount));
  const safeTaxPct = Math.max(0, isNaN(taxPercentage) ? 0 : taxPercentage);

  const taxAmount = (safeBill * safeTaxPct) / 100;
  const subtotalWithTax = safeBill + taxAmount;
  
  // Calculate tip on subtotal (before tax or after tax - standard practice is subtotal, but calculating on bill amount)
  let rawTipAmount = (safeBill * safeTipPct) / 100;
  let rawTotalAmount = subtotalWithTax + rawTipAmount;

  let rawTotalPerPerson = safePeople > 0 ? rawTotalAmount / safePeople : rawTotalAmount;
  let rawTipPerPerson = safePeople > 0 ? rawTipAmount / safePeople : rawTipAmount;

  let finalTotalAmount = rawTotalAmount;
  let finalTotalPerPerson = rawTotalPerPerson;
  let roundingAdjustment = 0;

  if (roundUpPerPerson) {
    const roundedPerPerson = Math.ceil(rawTotalPerPerson);
    roundingAdjustment = (roundedPerPerson - rawTotalPerPerson) * safePeople;
    finalTotalPerPerson = roundedPerPerson;
    finalTotalAmount = rawTotalAmount + roundingAdjustment;
  } else if (roundUpTotal) {
    const roundedTotal = Math.ceil(rawTotalAmount);
    roundingAdjustment = roundedTotal - rawTotalAmount;
    finalTotalAmount = roundedTotal;
    finalTotalPerPerson = finalTotalAmount / safePeople;
  }

  const finalTipAmount = Math.max(0, finalTotalAmount - subtotalWithTax);
  const finalTipPerPerson = finalTipAmount / safePeople;
  const effectiveTipPercentage = safeBill > 0 ? (finalTipAmount / safeBill) * 100 : safeTipPct;

  return {
    billAmount: safeBill,
    tipPercentage: safeTipPct,
    peopleCount: safePeople,
    taxPercentage: safeTaxPct,
    roundUpPerPerson,
    roundUpTotal,
    taxAmount,
    subtotalWithTax,
    tipAmount: finalTipAmount,
    totalAmount: finalTotalAmount,
    tipPerPerson: finalTipPerPerson,
    totalPerPerson: finalTotalPerPerson,
    effectiveTipPercentage,
    roundingAdjustment,
  };
}

export function formatCurrency(amount: number, currencySymbol: string = '$'): string {
  if (isNaN(amount)) return `${currencySymbol}0.00`;
  const formattedNumber = amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${currencySymbol}${formattedNumber}`;
}

export function getTipRatingLabel(percentage: number): { emoji: string; label: string; colorClass: string } {
  if (percentage === 0) {
    return { emoji: '😶', label: 'No Tip', colorClass: 'text-slate-500 bg-slate-100 dark:bg-slate-800' };
  } else if (percentage < 10) {
    return { emoji: '🙂', label: 'Modest', colorClass: 'text-amber-700 bg-amber-50 dark:bg-amber-950/40' };
  } else if (percentage < 15) {
    return { emoji: '😊', label: 'Fair', colorClass: 'text-blue-700 bg-blue-50 dark:bg-blue-950/40' };
  } else if (percentage < 20) {
    return { emoji: '😃', label: 'Good', colorClass: 'text-emerald-700 bg-emerald-50 dark:bg-emerald-950/40' };
  } else if (percentage < 25) {
    return { emoji: '🌟', label: 'Great', colorClass: 'text-violet-700 bg-violet-50 dark:bg-violet-950/40' };
  } else if (percentage < 35) {
    return { emoji: '💖', label: 'Generous', colorClass: 'text-rose-700 bg-rose-50 dark:bg-rose-950/40' };
  } else {
    return { emoji: '🚀', label: 'Legendary', colorClass: 'text-amber-800 bg-amber-100 dark:bg-amber-900/50' };
  }
}
