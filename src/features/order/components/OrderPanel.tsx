import { deliveryInfo } from '@/features/delivery/deliveryInfo';
import type { Order } from '../types';
import { OrderSummary } from './OrderSummary';
import { WhatsAppOrderLink } from './WhatsAppOrderLink';
import styles from './OrderPanel.module.css';

interface OrderPanelProps {
  order: Order;
}

export function OrderPanel({ order }: OrderPanelProps) {
  return (
    <aside className={styles.panel} aria-labelledby="order-heading">
      <h2 id="order-heading" className={styles.heading}>
        Your order
      </h2>
      <div className={styles.summary} aria-live="polite">
        <OrderSummary order={order} />
      </div>
      <WhatsAppOrderLink order={order} className={styles.button} />
      <p className={styles.hint}>
        WhatsApp opens with your order written out. Add your address and send it by{' '}
        {deliveryInfo.orderCutoff}.
      </p>
    </aside>
  );
}
