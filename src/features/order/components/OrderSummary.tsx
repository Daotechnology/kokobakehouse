import { formatNaira } from '@/lib/formatNaira';
import type { Order } from '../types';
import styles from './OrderSummary.module.css';

interface OrderSummaryProps {
  order: Order;
}

export function OrderSummary({ order }: OrderSummaryProps) {
  if (order.lines.length === 0) {
    return (
      <p className={styles.empty}>
        Nothing here yet. Tap + on anything from the menu and it shows up here.
      </p>
    );
  }

  return (
    <div>
      <ul className={styles.lines}>
        {order.lines.map(({ item, quantity }) => (
          <li key={item.id} className={styles.line}>
            <span>
              <span className={styles.quantity}>{quantity} ×</span> {item.name}
            </span>
            <span>{formatNaira(quantity * item.priceNaira)}</span>
          </li>
        ))}
      </ul>
      <dl className={styles.totals}>
        <div className={styles.totalRow}>
          <dt>Delivery</dt>
          <dd>{formatNaira(order.deliveryFeeNaira)}</dd>
        </div>
        <div className={`${styles.totalRow} ${styles.grandTotal}`}>
          <dt>Total</dt>
          <dd>{formatNaira(order.totalNaira)}</dd>
        </div>
      </dl>
    </div>
  );
}
