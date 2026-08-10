export type Currency = {
  code: string;
  symbol: string;
  name: string;
};

export const CURRENCIES: Currency[] = [
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'CAD', symbol: 'CA$', name: 'Canadian Dollar' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar' },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
];

export interface CalculationResult {
  billAmount: number;
  tipPercentage: number;
  peopleCount: number;
  taxPercentage: number;
  roundUpPerPerson: boolean;
  roundUpTotal: boolean;
  
  // Calculated outputs
  taxAmount: number;
  subtotalWithTax: number;
  tipAmount: number;
  totalAmount: number;
  
  tipPerPerson: number;
  totalPerPerson: number;
  
  effectiveTipPercentage: number;
  roundingAdjustment: number;
}

export interface CalculationHistoryItem {
  id: string;
  timestamp: number;
  billAmount: number;
  tipPercentage: number;
  peopleCount: number;
  totalPerPerson: number;
  totalAmount: number;
  currencySymbol: string;
}
