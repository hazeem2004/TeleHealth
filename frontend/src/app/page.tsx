import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main id="main-content" className={styles.main}>
        <div className={styles.intro}>
          <h1>Telehealth Platform</h1>
          <p>Secure Patient-Provider Portal</p>
        </div>

        <div className={styles.ctas}>
          <a
            className={styles.primary}
            href="#"
          >
            Log In
          </a>
        </div>
      </main>
    </div>
  );
}
