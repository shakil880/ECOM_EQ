'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAdmin } from '@/context/AdminContext';
import { AdminLayout } from '@/components/AdminLayout';
import { ProductForm } from '@/components/ProductForm';
import { Product } from '@/types';
import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function AddProduct() {
  const router = useRouter();
  const { isLoggedIn } = useAdmin();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!isLoggedIn) {
      router.push('/admin/login');
    }
  }, [isLoggedIn, router]);

  const handleSubmit = async (data: Partial<Product>, imageFile?: File | null) => {
    setIsLoading(true);
    try {
      const payload = new FormData();
      payload.append('product', JSON.stringify(data));

      if (imageFile) {
        payload.append('imageFile', imageFile);
      }

      const response = await fetch('/api/admin/products', {
        method: 'POST',
        headers: {
          'X-Admin-Token': localStorage.getItem('adminToken') || '',
        },
        body: payload,
      });

      if (response.ok) {
        alert('Product added successfully!');
        router.push('/admin/products');
      } else {
        const error = await response.json();
        throw new Error(error.error || 'Failed to add product');
      }
    } catch (error) {
      console.error('Error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  if (!isLoggedIn) return null;

  return (
    <AdminLayout>
      <div>
        <div className="mb-8">
          <Link
            href="/admin/products"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium mb-4"
          >
            <ArrowLeft size={20} />
            Back to Products
          </Link>
          <h1 className="text-4xl font-bold text-gray-900">Add New Product</h1>
        </div>

        <div className="bg-white rounded-lg shadow p-8">
          <ProductForm onSubmit={handleSubmit} isLoading={isLoading} />
        </div>
      </div>
    </AdminLayout>
  );
}
