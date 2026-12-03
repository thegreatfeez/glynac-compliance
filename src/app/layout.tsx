import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Glynac",
  description: "Wealth management and compliance platform",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
