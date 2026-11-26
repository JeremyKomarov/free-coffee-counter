import { Coffee, Gift, PartyPopper } from "lucide-react";
import styles from "./StatsStrip.module.scss";

export default function StatsStrip({ cups, free, ready }) {
  const items = [
    { label: "cups bought", value: cups, icon: Coffee, tone: styles.peach },
    { label: "free coffees", value: free, icon: Gift, tone: styles.mint },
    { label: "ready now", value: ready, icon: PartyPopper, tone: styles.pink },
  ];

  return (
    <ul className={styles.strip}>
      {items.map(({ label, value, icon: Icon, tone }) => (
        <li key={label} className={`${styles.item} ${tone}`}>
          <Icon className={styles.icon} aria-hidden="true" />
          <strong className={styles.value}>{value}</strong>
          <span className={styles.label}>{label}</span>
        </li>
      ))}
    </ul>
  );
}
