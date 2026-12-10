import type { Quantities } from '@/features/order/types';
import type { MenuItem } from '../types';
import { MenuItemRow } from './MenuItemRow';
import styles from './MenuList.module.css';

interface MenuListProps {
  items: readonly MenuItem[];
  quantities: Quantities;
  maxQuantity: number;
  onAdd: (itemId: string) => void;
  onRemove: (itemId: string) => void;
}

export function MenuList({ items, quantities, maxQuantity, onAdd, onRemove }: MenuListProps) {
  return (
    <section aria-labelledby="menu-heading">
      <h2 id="menu-heading" className={styles.heading}>
        This weekend's menu
      </h2>
      <p className={styles.note}>Baked the morning it leaves for delivery.</p>
      <ul className={styles.list}>
        {items.map((item) => (
          <MenuItemRow
            key={item.id}
            item={item}
            quantity={quantities[item.id] ?? 0}
            maxQuantity={maxQuantity}
            onAdd={() => onAdd(item.id)}
            onRemove={() => onRemove(item.id)}
          />
        ))}
      </ul>
    </section>
  );
}
