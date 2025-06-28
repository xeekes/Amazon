import React from "react";
import styles from "./InputField.module.scss"; // или .module.scss, если ты используешь модули

export default function InputField({
  label,
  id,
  type = "text",
  placeholder,
  value,
  onChange,
  required = false,
  ...props
}) {
  return (
    <div className={styles.input_group}>
      <label htmlFor={id}>{label}</label>
      <input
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
