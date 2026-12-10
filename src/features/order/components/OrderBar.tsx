import { ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { formatNaira } from '@/lib/formatNaira';
import type { Order } from '../types';
import { OrderSummary } from './OrderSummary';
import { WhatsAppOrderLink } from './WhatsAppOrderLink';
import styles from './OrderBar.module.css';

interface OrderBarProps {
  order: Order;
}

export function OrderBar({ order }: OrderBarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const hasItems = order.itemCount > 0;
  const showDetails = isOpen && hasItems;

  return (
    <div className={styles.dock}>
      <div className={styles.bar}>
        {showDetails && (
          <div id="order-bar-details" className={styles.details}>
            <OrderSummary order={order} />
          </div>
        )}
        <div className={styles.row}>
          {hasItems ? (
            <button
              type="button"
              className={styles.toggle}
              aria-expanded={showDetails}
              aria-controls="order-bar-details"
              onClick={() => setIsOpen((open) => !open)}
            >
              <span className={styles.count}>
                {order.itemCount} {order.itemCount === 1 ? 'item' : 'items'}
                <ChevronUp
                  size={16}
                  strokeWidth={2.25}
                  aria-hidden="true"
                  className={styles.chevron}
                  data-open={showDetails}
                />
              </span>
              <span className={styles.total} aria-live="polite">
                {formatNaira(order.totalNaira)}
              </span>
            </button>
          ) : (
            <p className={styles.empty}>Nothing added yet</p>
          )}
          <WhatsAppOrderLink order={order} />
        </div>
      </div>
    </div>
  );
}
