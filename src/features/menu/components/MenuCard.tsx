import { QuantityStepper } from '@/components/ui/QuantityStepper';
import { formatNaira } from '@/lib/formatNaira';
import type { MenuItem } from '../types';
import styles from './MenuCard.module.css';

interface MenuCardProps {
  item: MenuItem;
  quantity: number;
  maxQuantity: number;
  onAdd: () => void;
  onRemove: () => void;
}

export function MenuCard({ item, quantity, maxQuantity, onAdd, onRemove }: MenuCardProps) {
  return (
    <li className={styles.card} data-selected={quantity > 0}>
      <div className={styles.photo}>
        <img
          src={`/images/${item.image}-400.webp`}
          srcSet={`/images/${item.image}-400.webp 400w, /images/${item.image}-800.webp 800w`}
          sizes="(min-width: 64rem) 16rem, (min-width: 40rem) 45vw, 50vw"
          width={400}
          height={300}
          alt={item.imageAlt}
          loading="lazy"
          decoding="async"
        />
        {item.tag && <span className={styles.tag}>{item.tag}</span>}
      </div>
      <div className={styles.body}>
        <h3 className={styles.name}>{item.name}</h3>
        <p className={styles.description}>{item.description}</p>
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
