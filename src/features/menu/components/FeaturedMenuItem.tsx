import { QuantityStepper } from '@/components/ui/QuantityStepper';
import { formatNaira } from '@/lib/formatNaira';
import type { MenuItem } from '../types';
import { MenuPhoto } from './MenuPhoto';
import styles from './FeaturedMenuItem.module.css';

interface FeaturedMenuItemProps {
  item: MenuItem;
  label: string;
  quantity: number;
  maxQuantity: number;
  onAdd: () => void;
  onRemove: () => void;
}

export function FeaturedMenuItem({
  item,
  label,
  quantity,
  maxQuantity,
  onAdd,
  onRemove,
}: FeaturedMenuItemProps) {
  return (
    <article className={styles.featured}>
      <MenuPhoto
        item={item}
        quantity={quantity}
        sizes="(min-width: 64rem) 22rem, 100vw"
        className={styles.photo}
      />
      <div className={styles.body}>
        <p className={styles.label}>{label}</p>
        <h3 className={styles.name}>{item.name}</h3>
        <p className={styles.description}>{item.description}</p>
        <div className={styles.purchase}>
          <p className={styles.price}>{formatNaira(item.priceNaira)}</p>
          <QuantityStepper
            itemName={item.name}
            quantity={quantity}
            max={maxQuantity}
            onAdd={onAdd}
            onRemove={onRemove}
          />
        </div>
      </div>
    </article>
  );
}
