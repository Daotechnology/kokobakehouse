import type { Quantities } from '@/features/order/types';
import type { MenuItem } from '../types';
import { MenuCard } from './MenuCard';
import styles from './MenuSection.module.css';

interface MenuSectionProps {
  items: readonly MenuItem[];
  quantities: Quantities;
  maxQuantity: number;
  onAdd: (itemId: string) => void;
  onRemove: (itemId: string) => void;
}

export function MenuSection({ items, quantities, maxQuantity, onAdd, onRemove }: MenuSectionProps) {
  return (
    <section id="menu" className={`page-width ${styles.section}`} aria-labelledby="menu-heading">
      <div className={styles.header}>
        <h2 id="menu-heading" className={styles.heading}>
          This weekend's menu
        </h2>
        <p className={styles.note}>Tap + to add items. Your total shows at the bottom.</p>
      </div>
      <ul className={styles.grid}>
        {items.map((item) => (
          <MenuCard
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
