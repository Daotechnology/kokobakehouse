import type { MenuItem } from './types';

export const menuItems: readonly MenuItem[] = [
  {
    id: 'meat-pie',
    name: 'Meat pie',
    description: 'Buttery crust, minced beef, potato and carrot.',
    priceNaira: 1200,
    image: 'meat-pie',
    imageAlt: 'Three crimped, golden meat pies on a wooden board',
  },
  {
    id: 'agege-bread',
    name: 'Agege bread',
    description: 'Large loaf. Soft, stretchy and a little sweet.',
    priceNaira: 1800,
    image: 'agege-bread',
    imageAlt: 'Rows of tall, freshly baked white loaves stacked on a shelf',
  },
  {
    id: 'small-chops',
    name: 'Small chops pack',
    description:
      '20 pieces of puff-puff, samosa, spring rolls and peppered gizzard. Enough for a small party, or a very good Saturday.',
    priceNaira: 6500,
    image: 'small-chops',
    imageAlt: 'A bowl of round, golden puff-puff',
    featured: { label: 'Party favourite' },
  },
  {
    id: 'sausage-roll',
    name: 'Sausage roll',
    description: 'Flaky pastry wrapped around a seasoned sausage.',
    priceNaira: 900,
    image: 'sausage-roll',
    imageAlt: 'A tray of sausage rolls with flaky golden pastry',
  },
];
