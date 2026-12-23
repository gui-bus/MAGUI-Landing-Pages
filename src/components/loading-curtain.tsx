"use client";

import { useEffect, useState } from "react";
import styles from "./loading-curtain.module.css";

const STORAGE_KEY = "mg-curtain-seen";

export function LoadingCurtain() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY)) return;
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage access errors in restricted browsing modes.
    }
    setShow(true);
    const timer = setTimeout(() => setShow(false), 700);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <div className={styles.curtain} aria-hidden="true">
      <div className={styles.backdrop} />
      <div className={styles.logo}>
        <div className={styles.wordmark}>
          {"MAGUI.studio".split("").map((character, index) => (
            <span
              key={index}
              className={index < 5 ? styles.mainLetter : index === 5 ? styles.dot : styles.studioLetter}
              style={{ animationDelay: index * 12 + "ms" }}
            >
              {character}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
