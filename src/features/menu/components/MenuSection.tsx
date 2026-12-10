import type { Quantities } from '@/features/order/types';
import type { MenuItem } from '../types';
import { FeaturedMenuItem } from './FeaturedMenuItem';
import { MenuRow } from './MenuRow';
import styles from './MenuSection.module.css';

interface MenuSectionProps {
  items: readonly MenuItem[];
  quantities: Quantities;
  maxQuantity: number;
  onAdd: (itemId: string) => void;
  onRemove: (itemId: string) => void;
}

export function MenuSection({ items, quantities, maxQuantity, onAdd, onRemove }: MenuSectionProps) {
  const featuredItem = items.find((item) => item.featured);
  const otherItems = items.filter((item) => item !== featuredItem);

  return (
    <section id="menu" className={styles.section} aria-labelledby="menu-heading">
      <h2 id="menu-heading" className={styles.heading}>
        This weekend's menu
      </h2>
      <p className={styles.note}>Everything is baked the morning it goes out.</p>

      {featuredItem?.featured && (
        <div className={styles.featured}>
          <FeaturedMenuItem
            item={featuredItem}
            label={featuredItem.featured.label}
            quantity={quantities[featuredItem.id] ?? 0}
            maxQuantity={maxQuantity}
            onAdd={() => onAdd(featuredItem.id)}
            onRemove={() => onRemove(featuredItem.id)}
          />
        </div>
      )}

      <ul className={styles.list}>
        {otherItems.map((item) => (
          <MenuRow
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
