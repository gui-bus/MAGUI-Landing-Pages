"use client";

import { usePathname } from "next/navigation";
import styles from "./loading-curtain.module.css";

export function LoadingCurtain() {
  const pathname = usePathname();
  if (pathname !== "/") return null;

  return (
    <div className={styles.curtain} aria-hidden="true">
      <div className={styles.backdrop} />
      <div className={styles.logo}>
        <div className={styles.wordmark}>
          {"MAGUI.studio".split("").map((character, index) => (
            <span
              key={index}
              className={index < 5 ? styles.mainLetter : index === 5 ? styles.dot : styles.studioLetter}
              style={{ animationDelay: index * 24 + "ms" }}
            >
              {character}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
