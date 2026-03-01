import { Booking, PRICES, ADDONS } from '../types';

export const calculateTotal = (propertyType: string, selectedAddons: string[]) => {
  const basePrice = PRICES[propertyType as keyof typeof PRICES] || 0;
  const addonsPrice = selectedAddons.reduce((sum, addonId) => {
    const addon = ADDONS.find(a => a.id === addonId);
    return sum + (addon?.price || 0);
  }, 0);
  return basePrice + addonsPrice;
};

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};
