import styles from "./Button.module.scss";

export default function Button({
  children,
  variant = "primary",
  size = "md",
  icon: Icon,
  iconOnly = false,
  className = "",
  type = "button",
  ...props
}) {
  const classes = [
    styles.button,
    styles[variant],
    styles[size],
    iconOnly ? styles.iconOnly : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button type={type} className={classes} {...props}>
      {Icon && <Icon className={styles.icon} aria-hidden="true" />}
      {iconOnly ? <span className={styles.srOnly}>{children}</span> : children}
    </button>
  );
}
