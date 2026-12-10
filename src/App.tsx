import { Hero } from '@/components/Hero';
import { SiteFooter } from '@/components/SiteFooter';
import { HowItWorks } from '@/features/delivery/components/HowItWorks';
import { MenuSection } from '@/features/menu/components/MenuSection';
import { menuItems } from '@/features/menu/menuItems';
import { OrderBar } from '@/features/order/components/OrderBar';
import { OrderPanel } from '@/features/order/components/OrderPanel';
import { MAX_QUANTITY_PER_ITEM, useOrder } from '@/features/order/hooks/useOrder';
import { useScrollToHashOnLoad } from '@/lib/useScrollToHashOnLoad';
import styles from './App.module.css';

export function App() {
  const { quantities, order, addOne, removeOne } = useOrder(menuItems);
  useScrollToHashOnLoad();

  return (
    <>
      <Hero />
      <main className={`page-width ${styles.ordering}`}>
        <MenuSection
          items={menuItems}
          quantities={quantities}
          maxQuantity={MAX_QUANTITY_PER_ITEM}
          onAdd={addOne}
          onRemove={removeOne}
        />
        <div className={styles.panelColumn}>
          <OrderPanel order={order} />
        </div>
      </main>
      <HowItWorks />
      <SiteFooter />
      <OrderBar order={order} />
    </>
  );
}
