import { Coffee } from "lucide-react";
import styles from "./CupProgress.module.scss";

export default function CupProgress({ filled, required }) {
  return (
    <div className={styles.wrap}>
      <ol className={styles.cups} aria-label={`${filled} of ${required} cups`}>
        {Array.from({ length: required }, (_, index) => (
          <li key={index} className={`${styles.cup} ${index < filled ? styles.filled : ""}`}>
            <Coffee aria-hidden="true" />
          </li>
        ))}
      </ol>
    </div>
  );
}
