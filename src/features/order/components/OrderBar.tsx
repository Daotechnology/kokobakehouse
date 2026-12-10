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
  const summary =
    itemCount === 0
      ? 'Nothing picked yet'
      : `${itemCount} ${itemCount === 1 ? 'item' : 'items'}, ${formatNaira(totalNaira)}`;

  return (
    <div className={styles.bar}>
      <p className={styles.summary} aria-live="polite">
        {summary}
      </p>
      <a className={styles.orderButton} href={href} target="_blank" rel="noopener noreferrer">
        Order on WhatsApp
      </a>
      <p className={styles.hint}>
        WhatsApp opens with your order written out. Add your address, then send.
      </p>
    </div>
  );
}
