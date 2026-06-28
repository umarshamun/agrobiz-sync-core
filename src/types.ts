export interface Farmer {
  id: string;
  name: string;
  location: string;
  phone: string;
  category: 'Crop' | 'Livestock' | 'Mixed';
  createdAt: number;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  pricePerUnit: number;
  lastUpdated: number;
}

export interface Sale {
  id: string;
  itemId: string;
  quantity: number;
  totalPrice: number;
  customerName: string;
  timestamp: number;
  receiptId: string;
}

export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: string;
  timestamp: number;
}
