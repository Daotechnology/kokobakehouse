import { env } from '@/lib/env';
import { formatNaira } from '@/lib/formatNaira';
import { buildOrderMessage, buildWhatsAppLink } from '../lib/buildWhatsAppLink';
import type { OrderLine } from '../types';
import styles from './OrderBar.module.css';

interface OrderBarProps {
  lines: readonly OrderLine[];
  itemCount: number;
  totalNaira: number;
}

export function OrderBar({ lines, itemCount, totalNaira }: OrderBarProps) {
  const href = buildWhatsAppLink(env.whatsappNumber, buildOrderMessage(lines, totalNaira));

  return (
    <div className={styles.dock}>
      <div className={styles.bar}>
        <p className={styles.summary} aria-live="polite">
          {itemCount === 0 ? (
            <span className={styles.empty}>Nothing added yet</span>
          ) : (
            <>
              <span className={styles.count}>
                {itemCount} {itemCount === 1 ? 'item' : 'items'}
              </span>
              <span className={styles.total}>{formatNaira(totalNaira)}</span>
            </>
          )}
        </p>
        <a className={styles.orderButton} href={href} target="_blank" rel="noopener noreferrer">
          Order on WhatsApp
        </a>
      </div>
    </div>
  );
}
