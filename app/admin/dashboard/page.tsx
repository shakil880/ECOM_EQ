'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAdmin } from '@/context/AdminContext';
import { AdminLayout } from '@/components/AdminLayout';
import { Product, Category } from '@/types';
import { Package, ShoppingCart, Tag, Plus, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboard() {
  const router = useRouter();
  const { isLoggedIn, token } = useAdmin();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isLoggedIn) {
      router.push('/admin/login');
    }
  }, [isLoggedIn, router]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          fetch('/api/admin/products', {
            headers: {
              'x-admin-token': token || '',
            },
          }),
          fetch('/api/admin/categories', {
            headers: {
              'x-admin-token': token || '',
            },
          }),
        ]);
        const productsData = await productsRes.json();
        const categoriesData = await categoriesRes.json();
        setProducts(productsData.products || []);
        setCategories(categoriesData.categories || []);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    if (isLoggedIn && token) {
      fetchData();
    }
  }, [isLoggedIn, token]);

  if (!isLoggedIn) return null;

  const stats = [
    {
      title: 'Total Products',
      value: products.length,
      icon: Package,
      color: 'bg-blue-500',
    },
    {
      title: 'In Stock',
      value: products.filter((p) => p.inStock).length,
      icon: ShoppingCart,
      color: 'bg-green-500',
    },
    {
      title: 'Total Categories',
      value: categories.length,
      icon: Tag,
      color: 'bg-purple-500',
    },
  ];

  return (
    <AdminLayout>
      <div className="w-full">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 sm:mb-8">Dashboard</h1>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.title} className="bg-white rounded-lg shadow p-4 sm:p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-xs sm:text-sm font-medium">{stat.title}</p>
                    <p className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                  </div>
                  <div className={`${stat.color} p-2 sm:p-3 rounded-lg shrink-0`}>
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6">
          <div className="bg-white rounded-xl shadow p-4 sm:p-6 border border-blue-100">
            <div className="flex items-center justify-between gap-3 mb-4">
              <div>
                <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
                  Product Actions
                </p>
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 mt-1">Manage Products</h2>
              </div>
              <div className="bg-blue-50 text-blue-600 p-3 rounded-xl">
                <Package size={22} />
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/admin/products/add"
                className="inline-flex w-full sm:w-auto justify-center items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-4 sm:px-6 rounded-lg transition text-sm sm:text-base"
              >
                <Plus size={18} />
                Add New Product
              </Link>
              <Link
                href="/admin/products"
                className="inline-flex w-full sm:w-auto justify-center items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-semibold py-2.5 px-4 sm:px-6 rounded-lg transition text-sm sm:text-base"
              >
                View All Products
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow p-4 sm:p-6 border border-purple-100">
            <div className="flex items-center justify-between gap-3 mb-4">
              <div>
                <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-purple-600">
                  Category Actions
                </p>
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 mt-1">Manage Categories</h2>
              </div>
              <div className="bg-purple-50 text-purple-600 p-3 rounded-xl">
                <Tag size={22} />
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/admin/categories/add"
                className="inline-flex w-full sm:w-auto justify-center items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2.5 px-4 sm:px-6 rounded-lg transition text-sm sm:text-base"
              >
                <Plus size={18} />
                Add Category
              </Link>
              <Link
                href="/admin/categories"
                className="inline-flex w-full sm:w-auto justify-center items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-semibold py-2.5 px-4 sm:px-6 rounded-lg transition text-sm sm:text-base"
              >
                Manage Categories
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
