import styles from "./Skeleton.module.scss";

type SkeletonProps = {
  width?: string;
  height?: string;
  radius?: string;
};

export function Skeleton({
  width = "100%",
  height = "1rem",
  radius = "var(--radius-sm)",
}: SkeletonProps) {
  return (
    <span
      className={styles.skeleton}
      style={{ width, height, borderRadius: radius }}
      aria-hidden="true"
    />
  );
}
