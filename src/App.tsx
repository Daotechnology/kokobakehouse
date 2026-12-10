import { Hero } from '@/components/Hero';
import { SiteFooter } from '@/components/SiteFooter';
import { DeliveryDetails } from '@/features/delivery/components/DeliveryDetails';
import { HowItWorks } from '@/features/delivery/components/HowItWorks';
import { MenuSection } from '@/features/menu/components/MenuSection';
import { menuItems } from '@/features/menu/menuItems';
import { OrderBar } from '@/features/order/components/OrderBar';
import { MAX_QUANTITY_PER_ITEM, useOrder } from '@/features/order/hooks/useOrder';

export function App() {
  const order = useOrder(menuItems);

  return (
    <>
      <Hero />
      <main>
        <DeliveryDetails />
        <MenuSection
          items={menuItems}
          quantities={order.quantities}
          maxQuantity={MAX_QUANTITY_PER_ITEM}
          onAdd={order.addOne}
          onRemove={order.removeOne}
        />
        <HowItWorks />
      </main>
      <SiteFooter />
      <OrderBar lines={order.lines} itemCount={order.itemCount} totalNaira={order.totalNaira} />
    </>
  );
}
