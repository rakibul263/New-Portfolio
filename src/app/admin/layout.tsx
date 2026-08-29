import type { Metadata } from "next";
import { ToastProvider } from "@/components/admin/AdminToast";
import { FloatingMessageNotification } from "@/components/FloatingMessageNotification";

export const metadata: Metadata = {
  title: "Admin Panel // Portfolio Control Center",
  description: "Management Console for Rakibul Shuvo Portfolio",
  robots: "noindex, nofollow",
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ToastProvider>
      <FloatingMessageNotification />
      {children}
    </ToastProvider>
  );
}
