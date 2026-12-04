import type { Metadata } from "next";
import Sidebar from "@/components/shared/Sidebar";
import Header from "@/components/shared/Header";
import { AuditLogProvider } from "@/providers/AuditLogProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Glynac",
  description: "Wealth management and compliance platform",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="bg-canvas text-ink antialiased">
        <div className="flex min-h-screen flex-col md:flex-row">
          <Sidebar />
          <div className="flex min-w-0 flex-1 flex-col">
            <Header />
            <AuditLogProvider>{children}</AuditLogProvider>
          </div>
        </div>
      </body>
    </html>
  );
}
