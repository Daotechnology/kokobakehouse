import { buildWhatsAppLink } from '../lib/buildWhatsAppLink';
import type { Order } from '../types';
import styles from './WhatsAppOrderLink.module.css';

interface WhatsAppOrderLinkProps {
  order: Order;
  className?: string;
}

export function WhatsAppOrderLink({ order, className }: WhatsAppOrderLinkProps) {
  return (
    <a
      className={`${styles.link} ${className ?? ''}`}
      href={buildWhatsAppLink(order)}
      target="_blank"
      rel="noopener noreferrer"
    >
      Order on WhatsApp
    </a>
  );
}
