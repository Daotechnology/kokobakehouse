import { env } from '@/lib/env';
import { formatNaira } from '@/lib/formatNaira';
import type { Order } from '../types';

export function buildOrderMessage(order: Order): string {
  const greeting = "Hello Koko Bakehouse, I'd like to order for weekend delivery";

  if (order.lines.length === 0) {
    return `${greeting}. What do you have this weekend?`;
  }

  return [
    `${greeting}:`,
    ...order.lines.map(({ item, quantity }) => `- ${quantity} x ${item.name}`),
    '',
    `Items: ${formatNaira(order.subtotalNaira)}`,
    `Delivery: ${formatNaira(order.deliveryFeeNaira)}`,
    `Total: ${formatNaira(order.totalNaira)}`,
    '',
    'Delivery day (Saturday or Sunday):',
    'Address:',
  ].join('\n');
}

export function buildWhatsAppLink(order: Order): string {
  return `https://wa.me/${env.whatsappNumber}?text=${encodeURIComponent(buildOrderMessage(order))}`;
}
