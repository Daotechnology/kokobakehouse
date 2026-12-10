import type { MenuItem } from '@/features/menu/types';

export type Quantities = Readonly<Record<string, number>>;

export interface OrderLine {
  item: MenuItem;
  quantity: number;
}
