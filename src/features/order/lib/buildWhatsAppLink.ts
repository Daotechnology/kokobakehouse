import { formatNaira } from '@/lib/formatNaira';
import type { OrderLine } from '../types';

export function buildOrderMessage(lines: readonly OrderLine[], totalNaira: number): string {
  const greeting = "Hello Koko Bakehouse, I'd like to order for weekend delivery";

  if (lines.length === 0) {
    return `${greeting}. What do you have this weekend?`;
  }

  const itemLines = lines.map(({ item, quantity }) => `- ${quantity} x ${item.name}`);

  return [
    `${greeting}:`,
    ...itemLines,
    `Total: ${formatNaira(totalNaira)}`,
    '',
    'Delivery day (Saturday or Sunday):',
    'Address:',
  ].join('\n');
}

export function buildWhatsAppLink(phoneNumber: string, message: string): string {
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}
