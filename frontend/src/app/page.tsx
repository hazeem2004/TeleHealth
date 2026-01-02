import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.logo}>TeleHealth Portal</div>
      </header>

      <main className={styles.main}>
        <div className={styles.intro}>
          <h1>Secure, Private Healthcare Access.</h1>
          <p>
            Connect with your provider safely from anywhere.
            Our platform prioritizes your privacy and security.
          </p>
        </div>

        <div className={styles.actions}>
          <div className={styles.roleGroup}>
            <h2>For Patients</h2>
            <button
              className={styles.buttonPrimary}
              aria-label="Log in to patient portal"
            >
              Patient Login
            </button>
            <p className={styles.helperText}>Book appointments, view records, and message your doctor.</p>
          </div>

          <div className={styles.roleGroup}>
            <h2>For Providers</h2>
            <button
              className={styles.buttonSecondary}
              aria-label="Log in to provider portal"
            >
              Provider Login
            </button>
            <p className={styles.helperText}>Manage schedule, conduct sessions, and review patient files.</p>
          </div>
        </div>
      </main>

      <footer className={styles.footer}>
        <p>Secure Connection | HIPAA Ready | 256-bit Encryption</p>
      </footer>
    </div>
  );
}
