export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  stock: number;
  description?: string;
  createdAt: string;
  isActive: boolean;
  tags: string[];
}

export type ViewMode = 'list' | 'card';

export interface ProductFormData {
  name: string;
  price: number | string;
  category: string;
  stock: number | string;
  description: string;
}

export interface FormErrors {
  name?: string;
  price?: string;
  category?: string;
  stock?: string;
}
