import type {
  HTMLAttributes,
  TableHTMLAttributes,
  TdHTMLAttributes,
  ThHTMLAttributes,
} from "react";
import styles from "./Table.module.scss";

type TableProps = TableHTMLAttributes<HTMLTableElement> & {
  /** Describes the table for screen readers; rendered visually hidden. */
  caption: string;
};

export function Table({ caption, className, children, ...rest }: TableProps) {
  return (
    <div className={styles.scroll}>
      <table
        className={[styles.table, className].filter(Boolean).join(" ")}
        {...rest}
      >
        <caption className={styles.caption}>{caption}</caption>
        {children}
      </table>
    </div>
  );
}

export function THead(props: HTMLAttributes<HTMLTableSectionElement>) {
  return <thead className={styles.thead} {...props} />;
}

export function TBody(props: HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody {...props} />;
}

export function TR(props: HTMLAttributes<HTMLTableRowElement>) {
  return <tr className={styles.tr} {...props} />;
}

export function TH({
  className,
  ...rest
}: ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      className={[styles.th, className].filter(Boolean).join(" ")}
      {...rest}
    />
  );
}

export function TD({
  className,
  ...rest
}: TdHTMLAttributes<HTMLTableCellElement>) {
  return (
    <td
      className={[styles.td, className].filter(Boolean).join(" ")}
      {...rest}
    />
  );
}
