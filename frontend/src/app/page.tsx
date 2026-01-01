"use client";

import Image from "next/image";
import styles from "./page.module.css";
import { Button } from "../components/ui/Button";
import { useState } from "react";

export default function Home() {
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleLogin = () => {
    setIsLoggingIn(true);
    // Simulate login delay
    setTimeout(() => {
      setIsLoggingIn(false);
      alert("This is a demo of the loading state!");
    }, 2000);
  };

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <Image
          className={styles.logo}
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className={styles.intro}>
          <h1>Telehealth Portal</h1>
          <p>
            Secure, accessible, and compliant healthcare platform.
          </p>
        </div>
        <div className={styles.ctas}>
          <Button
            onClick={handleLogin}
            isLoading={isLoggingIn}
            aria-label="Log in to patient portal"
          >
            Log In
          </Button>
          <a
            className={styles.secondary}
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
        </div>
      </main>
    </div>
  );
}
