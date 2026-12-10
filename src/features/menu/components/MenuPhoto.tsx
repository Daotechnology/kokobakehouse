import { imageUrl } from '@/lib/imageUrl';
import type { MenuItem } from '../types';
import styles from './MenuPhoto.module.css';

interface MenuPhotoProps {
  item: MenuItem;
  quantity: number;
  sizes: string;
  className?: string;
}

export function MenuPhoto({ item, quantity, sizes, className }: MenuPhotoProps) {
  return (
    <div className={`${styles.photo} ${className ?? ''}`}>
      <img
        src={imageUrl(`${item.image}-400.webp`)}
        srcSet={`${imageUrl(`${item.image}-400.webp`)} 400w, ${imageUrl(`${item.image}-800.webp`)} 800w`}
        sizes={sizes}
        width={400}
        height={300}
        alt={item.imageAlt}
        loading="lazy"
        decoding="async"
      />
      {quantity > 0 && (
        <span className={styles.badge} aria-hidden="true">
          {quantity}
        </span>
      )}
    </div>
  );
}
