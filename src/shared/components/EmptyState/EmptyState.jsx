import styles from "./EmptyState.module.scss";

export default function EmptyState({ icon: Icon, title, text, action }) {
  return (
    <div className={styles.empty}>
      {Icon && (
        <span className={styles.iconWrap}>
          <Icon className={styles.icon} aria-hidden="true" />
        </span>
      )}
      <h2 className={styles.title}>{title}</h2>
      {text && <p className={styles.text}>{text}</p>}
      {action}
    </div>
  );
}
