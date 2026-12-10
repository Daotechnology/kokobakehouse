import { CalendarDays, Clock, MapPin } from 'lucide-react';
import { deliveryInfo } from '@/features/delivery/deliveryInfo';
import { formatNaira } from '@/lib/formatNaira';
import { imageUrl } from '@/lib/imageUrl';
import styles from './Hero.module.css';

const ICON_PROPS = { size: 20, strokeWidth: 1.75, 'aria-hidden': true } as const;

export function Hero() {
  return (
    <header className={styles.hero}>
      <picture className={styles.photo}>
        <source
          media="(min-width: 48rem)"
          srcSet={`${imageUrl('hero-wide-1280.webp')} 1280w, ${imageUrl('hero-wide-1920.webp')} 1920w`}
          sizes="100vw"
        />
        <img
          src={imageUrl('hero-tall-600.webp')}
          srcSet={`${imageUrl('hero-tall-600.webp')} 600w, ${imageUrl('hero-tall-900.webp')} 900w`}
          sizes="100vw"
          width={600}
          height={900}
          alt="A bowl piled high with golden, crimped meat pies fresh from the oven"
          fetchPriority="high"
        />
      </picture>

      <div className={`page-width ${styles.signArea}`}>
        <div className={styles.sign}>
          <h1 className={styles.name}>
            <span>Koko</span> <span>Bakehouse</span>
          </h1>
          <p className={styles.status}>
            <span className={styles.statusDot} aria-hidden="true" />
            Weekend delivery now open
          </p>
          <p className={styles.intro}>
            Bread, meat pies and small chops, baked in the morning and brought to your door.
          </p>
          <a href="#menu" className={styles.cta}>
            See this weekend's menu
          </a>
        </div>
      </div>

      <div className={styles.baseboard}>
        <dl className={`page-width ${styles.facts}`}>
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
      </div>
    </header>
  );
}
