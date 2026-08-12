"use client";

import { useState } from "react";
import {
  Badge,
  Button,
  Dialog,
  EmptyState,
  ErrorState,
  Field,
  Input,
  Pagination,
  Select,
  Skeleton,
  Table,
  TBody,
  TD,
  TH,
  THead,
  TR,
} from "@/shared/components/ui";
import styles from "./DesignSystemPreview.module.scss";

const ROWS = [
  { id: "1", name: "Ada Lovelace", role: "Engineering", status: "Active" },
  { id: "2", name: "Grace Hopper", role: "Engineering", status: "Active" },
  { id: "3", name: "Katherine Johnson", role: "Analytics", status: "Inactive" },
];

export function DesignSystemPreview() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [email, setEmail] = useState("");

  return (
    <div className={styles.sections}>
      <section className={styles.section}>
        <h2>Buttons</h2>
        <div className={styles.row}>
          <Button variant="primary">Primary</Button>
          <Button>Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="primary" loading>
            Saving
          </Button>
          <Button disabled>Disabled</Button>
          <Button size="sm">Small</Button>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Form controls</h2>
        <div className={styles.grid}>
          <Field
            htmlFor="ds-name"
            label="Full name"
            hint="As it appears in the HR system."
          >
            <Input id="ds-name" placeholder="Ada Lovelace" />
          </Field>
          <Field
            htmlFor="ds-email"
            label="Work email"
            error="This email is already taken."
            required
          >
            <Input
              id="ds-email"
              type="email"
              value={email}
              invalid
              aria-describedby="ds-email-error"
              onChange={(event) => {
                setEmail(event.target.value);
              }}
            />
          </Field>
          <Field htmlFor="ds-department" label="Department">
            <Select id="ds-department" defaultValue="engineering">
              <option value="engineering">Engineering</option>
              <option value="analytics">Analytics</option>
              <option value="people">People</option>
            </Select>
          </Field>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Badges</h2>
        <div className={styles.row}>
          <Badge>Neutral</Badge>
          <Badge tone="accent">Accent</Badge>
          <Badge tone="success">Active</Badge>
          <Badge tone="warning">Pending</Badge>
          <Badge tone="danger">Deactivated</Badge>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Table and pagination</h2>
        <Table caption="Sample employees">
          <THead>
            <TR>
              <TH scope="col">Name</TH>
              <TH scope="col">Department</TH>
              <TH scope="col">Status</TH>
            </TR>
          </THead>
          <TBody>
            {ROWS.map((row) => (
              <TR key={row.id}>
                <TD>{row.name}</TD>
                <TD>{row.role}</TD>
                <TD>
                  <Badge tone={row.status === "Active" ? "success" : "neutral"}>
                    {row.status}
                  </Badge>
                </TD>
              </TR>
            ))}
          </TBody>
        </Table>
        <Pagination
          page={page}
          pageSize={25}
          totalItems={137}
          onPageChange={setPage}
        />
      </section>

      <section className={styles.section}>
        <h2>Loading</h2>
        <div className={styles.stack}>
          <Skeleton height="2rem" />
          <Skeleton width="70%" />
          <Skeleton width="45%" />
        </div>
      </section>

      <section className={styles.section}>
        <h2>Empty and error states</h2>
        <EmptyState
          title="No employees match these filters"
          description="Try clearing the search box or widening the department filter."
          action={<Button size="sm">Clear filters</Button>}
        />
        <ErrorState
          title="Could not load employees"
          description="The request failed with a 500. Retrying usually helps."
          action={<Button size="sm">Retry</Button>}
        />
      </section>

      <section className={styles.section}>
        <h2>Dialog</h2>
        <div className={styles.row}>
          <Button
            variant="primary"
            onClick={() => {
              setDialogOpen(true);
            }}
          >
            Open dialog
          </Button>
        </div>
        <Dialog
          open={dialogOpen}
          onClose={() => {
            setDialogOpen(false);
          }}
          title="Deactivate employee"
          footer={
            <>
              <Button
                onClick={() => {
                  setDialogOpen(false);
                }}
              >
                Cancel
              </Button>
              <Button
                variant="danger"
                onClick={() => {
                  setDialogOpen(false);
                }}
              >
                Deactivate
              </Button>
            </>
          }
        >
          <p>
            Deactivated employees keep their history but can no longer sign in.
          </p>
        </Dialog>
      </section>
    </div>
  );
}
