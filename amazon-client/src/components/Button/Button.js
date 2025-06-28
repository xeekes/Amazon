import React from "react";
import styles from "./Button.module.scss";

export default function Button({
  children,
  variant = "primary", // primary | secondary | ...
  state = "default", // default | hover | press | disabled
  icon = null,
  onlyIcon = false,
  type = "button", // "button" | "submit"
  ...props
}) {
  const classes = `${styles.button} ${styles[variant]} ${styles[state]} ${
    icon && !onlyIcon ? styles.withIcon : ""
  } ${onlyIcon ? styles.onlyIcon : ""}`;

  if (type === "submit") {
    return (
      <button
        type="submit"
        className={classes}
        disabled={state === "disabled"}
        {...props}
      >
        {icon && <span className={styles.icon}>{icon}</span>}
        {!onlyIcon && <span className={styles.label}>{children}</span>}
      </button>
    );
  }

  return (
    <button
      type="button"
      className={classes}
      disabled={state === "disabled"}
      {...props}
    >
      {icon && <span className={styles.icon}>{icon}</span>}
      {!onlyIcon && <span className={styles.label}>{children}</span>}
    </button>
  );
}
