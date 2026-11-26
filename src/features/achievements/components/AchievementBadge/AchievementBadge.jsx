import { Lock } from "lucide-react";
import styles from "./AchievementBadge.module.scss";

const dateFormat = new Intl.DateTimeFormat(undefined, { day: "numeric", month: "short", year: "numeric" });

export default function AchievementBadge({ rule, unlockedAt, current, tone }) {
  const Icon = unlockedAt ? rule.icon : Lock;
  const percent = Math.round((current / rule.target) * 100);

  return (
    <article className={`${styles.badge} ${unlockedAt ? styles.unlocked : styles.locked}`}>
      <span className={`${styles.iconWrap} ${styles[`tone${tone}`]}`}>
        <Icon className={styles.icon} aria-hidden="true" />
      </span>
      <div className={styles.text}>
        <h2 className={styles.title}>{rule.title}</h2>
        <p className={styles.description}>{rule.description}</p>
        {unlockedAt ? (
          <p className={styles.meta}>Unlocked {dateFormat.format(new Date(unlockedAt))}</p>
        ) : (
          <div className={styles.progress} aria-label={`${current} of ${rule.target}`}>
            <span className={styles.bar} style={{ width: `${percent}%` }} />
            <span className={styles.count}>
              {current}/{rule.target}
            </span>
          </div>
        )}
      </div>
    </article>
  );
}
