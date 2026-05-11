export type StyleType = 'Elegante' | 'Fashion' | 'Casual Chic' | 'Moderna' | 'Minimalista';
export type BudgetType = 1 | 2 | 3 | 4;

export interface Product {
  img: string;
  n: string;
  p: string;
  s: 'hot' | 'heart' | 'star';
  sl: string;
}

export interface AppState {
  style: StyleType | null;
  budget: BudgetType | null;
}
