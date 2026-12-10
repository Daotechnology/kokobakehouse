import styles from './Hero.module.css';

export function Hero() {
  return (
    <header className={styles.hero}>
      <div className={`page-width ${styles.layout}`}>
        <div className={styles.copy}>
          <h1 className={styles.sign}>
            <span>Koko</span> <span>Bakehouse</span>
          </h1>
          <p className={styles.status}>
            <span className={styles.statusDot} aria-hidden="true" />
            Weekend delivery now open
          </p>
          <p className={styles.intro}>
            Bread, meat pies and small chops, baked in the morning and brought to your door every
            Saturday and Sunday.
          </p>
          <a href="#menu" className={styles.cta}>
            See this weekend's menu
          </a>
        </div>
        <div className={styles.photoFrame}>
          <img
            src="/images/hero-640.webp"
            srcSet="/images/hero-640.webp 640w, /images/hero-1100.webp 1100w"
            sizes="(min-width: 60rem) 30rem, 100vw"
            width={640}
            height={800}
            alt="A pile of golden, crimped meat pies fresh from the oven"
            fetchPriority="high"
          />
        </div>
      </div>
    </header>
  );
}
