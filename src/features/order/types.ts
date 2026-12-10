import type { MenuItem } from '@/features/menu/types';

export type Quantities = Readonly<Record<string, number>>;

export interface OrderLine {
  item: MenuItem;
  quantity: number;
}

export interface Order {
  lines: readonly OrderLine[];
  itemCount: number;
  subtotalNaira: number;
  deliveryFeeNaira: number;
  totalNaira: number;
}
