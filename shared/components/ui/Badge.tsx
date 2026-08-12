import type { ReactNode } from "react";
import styles from "./Badge.module.scss";

type BadgeTone = "neutral" | "success" | "warning" | "danger" | "accent";

type BadgeProps = {
  tone?: BadgeTone;
  children: ReactNode;
};

export function Badge({ tone = "neutral", children }: BadgeProps) {
  return <span className={`${styles.badge} ${styles[tone]}`}>{children}</span>;
}
