"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./Dialog.module.scss";

type DialogProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
};

/**
 * Modal built on the native <dialog> element, which gives focus trapping,
 * inertness of the background and Escape handling without extra dependencies.
 */
export function Dialog({
  open,
  onClose,
  title,
  children,
  footer,
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog === null) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      onCancel={onClose}
      onClose={onClose}
    >
      <div className={styles.header}>
        <h2 className={styles.title}>{title}</h2>
        <button
          type="button"
          className={styles.close}
          onClick={onClose}
          aria-label="Close dialog"
        >
          &times;
        </button>
      </div>
      <div className={styles.body}>{children}</div>
      {footer !== undefined ? (
        <div className={styles.footer}>{footer}</div>
      ) : null}
    </dialog>
  );
}
