import styles from './Hero.module.css';

export function Hero() {
  return (
    <header className={styles.hero}>
      <div className={styles.inner}>
        <h1 className={styles.sign}>
          <span>Koko</span> <span>Bakehouse</span>
        </h1>
        <p className={styles.announcement}>Weekend delivery now open</p>
        <p className={styles.intro}>
          Bread, meat pies and small chops from our oven to your door, every Saturday and Sunday.
          Pick what you want and send your order on WhatsApp.
        </p>
      </div>
    </header>
  );
}
