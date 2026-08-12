import type { ReactNode } from "react";
import styles from "./ErrorState.module.scss";

type ErrorStateProps = {
  title: string;
  description?: string;
  action?: ReactNode;
};

export function ErrorState({ title, description, action }: ErrorStateProps) {
  return (
    <div className={styles.wrapper} role="alert">
      <p className={styles.title}>{title}</p>
      {description !== undefined ? (
        <p className={styles.description}>{description}</p>
      ) : null}
      {action}
    </div>
  );
}
