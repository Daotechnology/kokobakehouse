import { CalendarDays, Clock, MapPin } from 'lucide-react';
import { deliveryInfo } from '@/features/delivery/deliveryInfo';
import { formatNaira } from '@/lib/formatNaira';
import styles from './Hero.module.css';

const ICON_PROPS = { size: 20, strokeWidth: 1.75, 'aria-hidden': true } as const;

export function Hero() {
  return (
    <header className={styles.hero}>
      <div className={`page-width ${styles.layout}`}>
        <div className={styles.copy}>
          <h1 className={styles.sign}>
            <span>Koko</span> <span>Bakehouse</span>
          </h1>
          <p className={styles.status}>
            <span className={styles.statusDot} aria-hidden="true" />
            Weekend delivery now open
          </p>
          <p className={styles.intro}>
            Bread, meat pies and small chops, baked in the morning and brought to your door.
          </p>
          <dl className={styles.facts}>
            <div className={styles.fact}>
              <CalendarDays {...ICON_PROPS} />
              <dt>Delivery</dt>
              <dd>
                {deliveryInfo.days}, {deliveryInfo.hours}
              </dd>
            </div>
            <div className={styles.fact}>
              <Clock {...ICON_PROPS} />
              <dt>Order by</dt>
              <dd>{deliveryInfo.orderCutoff}</dd>
            </div>
            <div className={styles.fact}>
              <MapPin {...ICON_PROPS} />
              <dt>Areas</dt>
              <dd>
                {deliveryInfo.areas}, {formatNaira(deliveryInfo.feeNaira)} per order
              </dd>
            </div>
          </dl>
          <a href="#menu" className={styles.cta}>
            See this weekend's menu
          </a>
        </div>
        <div className={styles.photoFrame}>
          <img
            src="/images/hero-640.webp"
            srcSet="/images/hero-640.webp 640w, /images/hero-1100.webp 1100w"
            sizes="(min-width: 60rem) 32rem, 100vw"
            width={640}
            height={640}
            alt="A pile of golden, crimped meat pies fresh from the oven"
            fetchPriority="high"
          />
        </div>
      </div>
    </header>
  );
}
