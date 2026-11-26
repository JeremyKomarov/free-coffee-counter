import { Gift } from "lucide-react";
import styles from "./MapShopList.module.scss";

export default function MapShopList({ pins, selectedId, onSelect }) {
  return (
    <ul className={styles.list} aria-label="Shops on the map">
      {pins.map(({ shop, progress }) => (
        <li key={shop.id}>
          <button
            type="button"
            className={`${styles.item} ${shop.id === selectedId ? styles.selected : ""}`}
            onClick={() => onSelect(shop.id)}
          >
            <span className={styles.name}>{shop.name}</span>
            <span className={`${styles.badge} ${progress.isReady ? styles.ready : ""}`}>
              {progress.isReady ? (
                <>
                  <Gift aria-hidden="true" /> Free
                </>
              ) : (
                `${progress.filled}/${progress.required}`
              )}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
