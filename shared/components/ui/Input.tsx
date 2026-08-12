import type { InputHTMLAttributes } from "react";
import styles from "./Input.module.scss";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  invalid?: boolean;
};

export function Input({ invalid = false, className, ...rest }: InputProps) {
  const classes = [styles.input, invalid ? styles.invalid : null, className]
    .filter(Boolean)
    .join(" ");

  return <input className={classes} aria-invalid={invalid} {...rest} />;
}
