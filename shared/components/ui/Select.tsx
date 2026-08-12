import type { SelectHTMLAttributes } from "react";
import styles from "./Select.module.scss";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  invalid?: boolean;
};

export function Select({
  invalid = false,
  className,
  children,
  ...rest
}: SelectProps) {
  const classes = [styles.select, invalid ? styles.invalid : null, className]
    .filter(Boolean)
    .join(" ");

  return (
    <select className={classes} aria-invalid={invalid} {...rest}>
      {children}
    </select>
  );
}
