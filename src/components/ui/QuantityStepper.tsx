import { Minus, Plus } from 'lucide-react';
import styles from './QuantityStepper.module.css';

interface QuantityStepperProps {
  itemName: string;
  quantity: number;
  max: number;
  onAdd: () => void;
  onRemove: () => void;
}

export function QuantityStepper({
  itemName,
  quantity,
  max,
  onAdd,
  onRemove,
}: QuantityStepperProps) {
  return (
    <div className={styles.stepper} role="group" aria-label={`${itemName} quantity`}>
      <button
        type="button"
        className={styles.button}
        onClick={onRemove}
        disabled={quantity === 0}
        aria-label={`Remove one ${itemName}`}
      >
        <Minus size={18} strokeWidth={2.25} aria-hidden="true" />
      </button>
      <output className={styles.count} aria-live="polite">
        {quantity}
      </output>
      <button
        type="button"
        className={styles.button}
        onClick={onAdd}
        disabled={quantity >= max}
        aria-label={`Add one ${itemName}`}
      >
        <Plus size={18} strokeWidth={2.25} aria-hidden="true" />
      </button>
    </div>
  );
}
