import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ThemeRegistry } from "@/components/providers/ThemeRegistry";

export const metadata: Metadata = {
  title: "Series Tracker",
  description: "Track the TV series you watch",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="uk">
      <body>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}
