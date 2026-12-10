import { QuantityStepper } from '@/components/ui/QuantityStepper';
import { formatNaira } from '@/lib/formatNaira';
import type { MenuItem } from '../types';
import { MenuPhoto } from './MenuPhoto';
import styles from './MenuRow.module.css';

interface MenuRowProps {
  item: MenuItem;
  quantity: number;
  maxQuantity: number;
  onAdd: () => void;
  onRemove: () => void;
}

export function MenuRow({ item, quantity, maxQuantity, onAdd, onRemove }: MenuRowProps) {
  return (
    <li className={styles.row}>
      <MenuPhoto
        item={item}
        quantity={quantity}
        sizes="(min-width: 40rem) 9rem, 6rem"
        className={styles.photo}
      />
      <div className={styles.details}>
        <h3 className={styles.name}>{item.name}</h3>
        <p className={styles.description}>{item.description}</p>
        <p className={styles.price}>{formatNaira(item.priceNaira)}</p>
      </div>
      <div className={styles.stepper}>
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
