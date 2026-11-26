import styles from "./Field.module.scss";

export default function Field({ label, hint, error, id, ...inputProps }) {
  return (
    <label className={styles.field} htmlFor={id}>
      <span className={styles.label}>{label}</span>
      <input id={id} className={styles.input} aria-invalid={Boolean(error)} {...inputProps} />
      {error ? (
        <span className={styles.error}>{error}</span>
      ) : (
        hint && <span className={styles.hint}>{hint}</span>
      )}
    </label>
  );
}
