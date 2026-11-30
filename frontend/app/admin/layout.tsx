export const metadata = {
  title: "Admin Dashboard - Mamunur Rashid",
  description: "Portfolio Management Admin Panel",
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="admin-theme-root fixed inset-0 z-[9999] overflow-hidden">
      {children}
    </div>
  );
}
