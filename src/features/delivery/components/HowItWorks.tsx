import { deliveryInfo } from '../deliveryInfo';
import styles from './HowItWorks.module.css';

const steps = [
  {
    title: 'Pick your items',
    body: 'Choose from the menu above. Your total updates as you go.',
  },
  {
    title: 'Send the order on WhatsApp',
    body: `WhatsApp opens with your order already written out. Add your address and send it by ${deliveryInfo.orderCutoff}.`,
  },
  {
    title: 'Get it at your door',
    body: `We reply to confirm a delivery time, then bring it fresh on ${deliveryInfo.days}.`,
  },
] as const;

export function HowItWorks() {
  return (
    <section className={styles.section} aria-labelledby="how-heading">
      <div className="page-width">
        <h2 id="how-heading" className={styles.heading}>
          How weekend delivery works
        </h2>
        <ol className={styles.steps}>
          {steps.map((step, index) => (
            <li key={step.title} className={styles.step}>
              <span className={styles.number} aria-hidden="true">
                {index + 1}
              </span>
              <h3 className={styles.title}>{step.title}</h3>
              <p className={styles.body}>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
