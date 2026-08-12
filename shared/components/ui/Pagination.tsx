"use client";

import { Button } from "./Button";
import styles from "./Pagination.module.scss";

type PaginationProps = {
  /** 1-based current page. */
  page: number;
  pageSize: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  disabled?: boolean;
};

export function Pagination({
  page,
  pageSize,
  totalItems,
  onPageChange,
  disabled = false,
}: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const firstItem = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;
  const lastItem = Math.min(page * pageSize, totalItems);

  return (
    <nav className={styles.wrapper} aria-label="Pagination">
      <p className={styles.status} aria-live="polite">
        {firstItem}–{lastItem} of {totalItems}
      </p>
      <div className={styles.controls}>
        <Button
          size="sm"
          onClick={() => {
            onPageChange(page - 1);
          }}
          disabled={disabled || page <= 1}
        >
          Previous
        </Button>
        <span className={styles.page}>
          Page {page} of {totalPages}
        </span>
        <Button
          size="sm"
          onClick={() => {
            onPageChange(page + 1);
          }}
          disabled={disabled || page >= totalPages}
        >
          Next
        </Button>
      </div>
    </nav>
  );
}
