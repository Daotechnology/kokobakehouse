import { Hero } from '@/components/Hero';
import { menuItems } from '@/features/menu/menuItems';
import { MenuList } from '@/features/menu/components/MenuList';
import { OrderBar } from '@/features/order/components/OrderBar';
import { MAX_QUANTITY_PER_ITEM, useOrder } from '@/features/order/hooks/useOrder';
import { env } from '@/lib/env';
import { formatNigerianPhone } from '@/lib/formatPhone';
import styles from './App.module.css';

export function App() {
  const order = useOrder(menuItems);

  return (
    <div className={styles.layout}>
      <Hero />
      <main className={styles.main}>
        <MenuList
          items={menuItems}
          quantities={order.quantities}
          maxQuantity={MAX_QUANTITY_PER_ITEM}
          onAdd={order.addOne}
          onRemove={order.removeOne}
        />
        <OrderBar lines={order.lines} itemCount={order.itemCount} totalNaira={order.totalNaira} />
        <footer className={styles.footer}>
          <p>
            Questions before you order? WhatsApp or call us on{' '}
            <a href={`tel:+${env.whatsappNumber}`}>{formatNigerianPhone(env.whatsappNumber)}</a>.
          </p>
        </footer>
      </main>
    </div>
  );
}
