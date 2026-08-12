import type { Metadata } from "next";
import { DesignSystemPreview } from "./DesignSystemPreview";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "Design system",
};

export default function DesignSystemPage() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1>Design system</h1>
        <p className={styles.lead}>
          Shared primitives from <code>shared/components/ui</code>. Switch your
          OS colour scheme to check the dark tokens.
        </p>
      </header>
      <DesignSystemPreview />
    </main>
  );
}
