import { QuantityStepper } from '@/components/ui/QuantityStepper';
import { formatNaira } from '@/lib/formatNaira';
import type { MenuItem } from '../types';
import styles from './MenuItemRow.module.css';

interface MenuItemRowProps {
  item: MenuItem;
  quantity: number;
  maxQuantity: number;
  onAdd: () => void;
  onRemove: () => void;
}

export function MenuItemRow({ item, quantity, maxQuantity, onAdd, onRemove }: MenuItemRowProps) {
  return (
    <li className={styles.row}>
      <div className={styles.details}>
        <h3 className={styles.name}>{item.name}</h3>
        <p className={styles.description}>{item.description}</p>
      </div>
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
    </li>
  );
}
