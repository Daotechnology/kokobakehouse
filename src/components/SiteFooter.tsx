import { env } from '@/lib/env';
import { formatNigerianPhone } from '@/lib/formatPhone';
import styles from './SiteFooter.module.css';

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`page-width ${styles.inner}`}>
        <p className={styles.name}>Koko Bakehouse</p>
        <p>
          Questions before you order? WhatsApp or call{' '}
          <a href={`tel:+${env.whatsappNumber}`}>{formatNigerianPhone(env.whatsappNumber)}</a>.
        </p>
        <p className={styles.credit}>
          Photos from <a href="https://www.pexels.com">Pexels</a>.
        </p>
      </div>
    </footer>
  );
}
