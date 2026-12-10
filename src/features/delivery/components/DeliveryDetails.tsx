import { CalendarDays, Clock, MapPin } from 'lucide-react';
import { formatNaira } from '@/lib/formatNaira';
import { deliveryInfo } from '../deliveryInfo';
import styles from './DeliveryDetails.module.css';

const ICON_PROPS = { size: 22, strokeWidth: 1.75, 'aria-hidden': true } as const;

export function DeliveryDetails() {
  return (
    <section className={`page-width ${styles.section}`} aria-label="Delivery details">
      <dl className={styles.list}>
        <div className={styles.item}>
          <CalendarDays {...ICON_PROPS} className={styles.icon} />
          <dt>Delivery days</dt>
          <dd>
            {deliveryInfo.days}, {deliveryInfo.hours}
          </dd>
        </div>
        <div className={styles.item}>
          <Clock {...ICON_PROPS} className={styles.icon} />
          <dt>Order by</dt>
          <dd>{deliveryInfo.orderCutoff}</dd>
        </div>
        <div className={styles.item}>
          <MapPin {...ICON_PROPS} className={styles.icon} />
          <dt>Where we deliver</dt>
          <dd>
            {deliveryInfo.areas}. {formatNaira(deliveryInfo.feeNaira)} per order.
          </dd>
        </div>
      </dl>
    </section>
  );
}
