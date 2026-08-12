import type { Metadata } from "next";
import { QueryProvider } from "@/shared/lib/query";
import { QueryDevtools } from "@/shared/lib/query/Devtools";
import "./globals.scss";

export const metadata: Metadata = {
  title: {
    default: "People Admin",
    template: "%s | People Admin",
  },
  description: "Internal tool to manage employee information.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <QueryProvider>
          {children}
          <QueryDevtools />
        </QueryProvider>
      </body>
    </html>
  );
}
