"use client";

import { useEffect } from "react";
import styles from "./Toast.module.scss";

export default function Toast({ message, icon: Icon, onDone, duration = 3500 }) {
  useEffect(() => {
    if (!message) return undefined;
    const timer = setTimeout(onDone, duration);
    return () => clearTimeout(timer);
  }, [message, onDone, duration]);

  if (!message) return null;

  return (
    <div className={styles.toast} role="status">
      {Icon && <Icon className={styles.icon} aria-hidden="true" />}
      <span>{message}</span>
    </div>
  );
}
