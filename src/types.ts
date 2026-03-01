export interface Booking {
  id: number;
  name: string;
  phone: string;
  email: string;
  propertyType: '1 BHK' | '2 BHK' | '3 BHK';
  moveType: 'Move-In' | 'Move-Out';
  address: string;
  date: string;
  addons: string[];
  totalPrice: number;
  status: 'Pending' | 'Confirmed' | 'Completed';
  createdAt: string;
}

export const PRICES = {
  '1 BHK': 7999,
  '2 BHK': 11999,
  '3 BHK': 16999,
};

export const ADDONS = [
  { id: 'pest', name: 'Pest Control', price: 1499, icon: 'Bug' },
  { id: 'paint', name: 'Full Repaint', price: 8999, icon: 'Paintbrush' },
  { id: 'ac', name: 'AC Servicing', price: 1999, icon: 'Wind' },
  { id: 'sofa', name: 'Sofa Shampoo', price: 999, icon: 'Armchair' },
];
