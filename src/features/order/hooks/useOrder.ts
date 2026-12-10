import { useState } from 'react';
import { deliveryInfo } from '@/features/delivery/deliveryInfo';
import type { MenuItem } from '@/features/menu/types';
import type { Order, Quantities } from '../types';

// High enough for a family weekend, low enough to catch a stuck tap.
export const MAX_QUANTITY_PER_ITEM = 30;

export function useOrder(items: readonly MenuItem[]) {
  const [quantities, setQuantities] = useState<Quantities>({});

  const changeQuantity = (itemId: string, delta: 1 | -1) => {
    setQuantities((current) => {
      const next = (current[itemId] ?? 0) + delta;
      if (next < 0 || next > MAX_QUANTITY_PER_ITEM) return current;
      return { ...current, [itemId]: next };
    });
  };

  const lines = items
    .map((item) => ({ item, quantity: quantities[item.id] ?? 0 }))
    .filter((line) => line.quantity > 0);

  const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);
  const subtotalNaira = lines.reduce((sum, line) => sum + line.quantity * line.item.priceNaira, 0);
  const deliveryFeeNaira = itemCount > 0 ? deliveryInfo.feeNaira : 0;

  const order: Order = {
    lines,
    itemCount,
    subtotalNaira,
    deliveryFeeNaira,
    totalNaira: subtotalNaira + deliveryFeeNaira,
  };

  return {
    quantities,
    order,
    addOne: (itemId: string) => changeQuantity(itemId, 1),
    removeOne: (itemId: string) => changeQuantity(itemId, -1),
  };
}
