import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin Dashboard - EquipHub',
  description: 'Admin dashboard for managing products',
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
