'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAdmin } from '@/context/AdminContext';
import { AdminLayout } from '@/components/AdminLayout';
import { Category } from '@/types';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function EditCategory() {
  const router = useRouter();
  const params = useParams() as { id: string };
  const { isLoggedIn, token } = useAdmin();
  const [category, setCategory] = useState<Category | null>(null);
  const [formData, setFormData] = useState<Partial<Category>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isLoggedIn) {
      router.push('/admin/login');
      return;
    }

    const fetchCategory = async () => {
      try {
        const response = await fetch(`/api/admin/categories/${params.id}`, {
          headers: {
            'x-admin-token': token || '',
          },
        });
        const data = await response.json();
        if (response.ok) {
          setCategory(data.category);
          setFormData(data.category);
        } else {
          throw new Error(data.error || 'Category not found');
        }
      } catch (err) {
        console.error('Error fetching category:', err);
        router.push('/admin/categories');
      } finally {
        setIsLoading(false);
      }
    };

    if (token) {
      fetchCategory();
    }
  }, [isLoggedIn, params.id, router, token]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSaving(true);

    try {
      if (!formData.name || formData.name.trim() === '') {
        setError('Category name is required');
        setIsSaving(false);
        return;
      }

      // Exclude _id from the update payload
      const { _id, ...updateData } = formData;

      const response = await fetch(`/api/admin/categories/${params.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-token': token || '',
        },
        body: JSON.stringify(updateData),
      });

      if (response.ok) {
        alert('Category updated successfully!');
        router.push('/admin/categories');
      } else {
        const data = await response.json();
        setError(data.error || 'Failed to update category');
      }
    } catch (err) {
      console.error('Error:', err);
      setError('Failed to update category');
    } finally {
      setIsSaving(false);
    }
  };

  if (!isLoggedIn) return null;

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="text-center py-12">
          <p className="text-gray-500">Loading category...</p>
        </div>
      </AdminLayout>
    );
  }

  if (!category) {
    return (
      <AdminLayout>
        <div className="text-center py-12">
          <p className="text-gray-500">Category not found</p>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="w-full max-w-2xl">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/admin/categories" className="text-blue-600 hover:text-blue-800">
            <ArrowLeft size={24} />
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Edit Category</h1>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name || ''}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
                disabled={isSaving}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description || ''}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                disabled={isSaving}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Slug</label>
              <input
                type="text"
                value={formData.slug || ''}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-600 cursor-not-allowed"
                disabled
              />
              <p className="text-xs text-gray-500 mt-1">Auto-generated from name</p>
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                disabled={isSaving}
                className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 px-4 rounded-lg transition"
              >
                {isSaving ? 'Saving...' : 'Save Category'}
              </button>
              <Link
                href="/admin/categories"
                className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-4 rounded-lg transition text-center"
              >
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </AdminLayout>
  );
}
