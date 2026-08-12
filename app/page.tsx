import Link from "next/link";
import styles from "./page.module.scss";

export default function HomePage() {
  return (
    <main className={styles.main}>
      <h1>People Admin</h1>
      <p className={styles.lead}>
        The employee directory lands in a later phase. In the meantime, the
        shared UI primitives can be reviewed in the design system preview.
      </p>
      <Link href="/design-system">Design system preview</Link>
    </main>
  );
}
