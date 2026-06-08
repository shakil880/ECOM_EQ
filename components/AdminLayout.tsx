'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAdmin } from '@/context/AdminContext';
import { LogOut, LayoutDashboard, Package, Menu, X, Home, Tag } from 'lucide-react';

export const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const router = useRouter();
  const { isLoggedIn, logout } = useAdmin();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  if (!isLoggedIn) {
    return null;
  }

  const handleLogout = () => {
    logout();
    router.push('/admin/login');
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Mobile Top Bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between border-b border-gray-200 bg-white/95 backdrop-blur px-4 py-3 shadow-sm">
        <h1 className="text-lg font-bold text-gray-900">EquipHub Admin</h1>
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          aria-label={isSidebarOpen ? 'Close menu' : 'Open menu'}
          className="inline-flex items-center justify-center rounded-lg border border-gray-200 bg-gray-900 p-2 text-white shadow-sm transition hover:bg-gray-800"
        >
          {isSidebarOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 fixed md:relative top-0 left-0 w-64 h-screen bg-gray-900 text-white shadow-lg transition-transform duration-300 z-40 pt-16 md:pt-0`}
      >
        <div className="p-6 border-b border-gray-800 flex flex-col gap-4">
          <h1 className="text-2xl font-bold">EquipHub Admin</h1>
          <Link
            href="/"
            className="flex items-center gap-2 text-gray-300 hover:text-white transition text-sm"
            onClick={() => setIsSidebarOpen(false)}
          >
            <Home size={16} />
            Back to Store
          </Link>
        </div>

        <nav className="p-4 space-y-2">
          <Link
            href="/admin/dashboard"
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 transition"
            onClick={() => setIsSidebarOpen(false)}
          >
            <LayoutDashboard size={20} />
            Dashboard
          </Link>
          <Link
            href="/admin/products"
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 transition"
            onClick={() => setIsSidebarOpen(false)}
          >
            <Package size={20} />
            Products
          </Link>
          <Link
            href="/admin/categories"
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 transition"
            onClick={() => setIsSidebarOpen(false)}
          >
            <Tag size={20} />
            Categories
          </Link>
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-800">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-600 transition bg-gray-800 text-white font-medium"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/15 backdrop-blur-[1px] z-30"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-auto pt-16 md:pt-0">
        <div className="max-w-7xl mx-auto w-full p-4 sm:p-6 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
};
