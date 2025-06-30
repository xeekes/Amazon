import React from "react";
import styles from "./InputField.module.scss"; // или .module.scss, если ты используешь модули

export default function InputField({
  label,
  id,
  maxLength,
  type = "text",
  placeholder,
  value,
  onChange,
  required = false,
  ...props
}) {
  return (
    <div className={styles.input_group}>
      <label className={styles.title} htmlFor={id}>{label}</label>
      <label className={styles.value_size} htmlFor={id}>{value.length} / {maxLength} </label>
      <input
        maxLength={maxLength}
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        {...props}
      />
    </div>
  );
}
