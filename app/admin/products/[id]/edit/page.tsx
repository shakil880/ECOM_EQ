'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAdmin } from '@/context/AdminContext';
import { AdminLayout } from '@/components/AdminLayout';
import { ProductForm } from '@/components/ProductForm';
import { Product } from '@/types';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function EditProduct() {
  const router = useRouter();
  const params = useParams();
  const { isLoggedIn, token } = useAdmin();
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingData, setIsLoadingData] = useState(true);

  useEffect(() => {
    if (!isLoggedIn) {
      router.push('/admin/login');
      return;
    }

    const fetchProduct = async () => {
      try {
        const response = await fetch(`/api/admin/products/${params.id}`, {
          headers: {
            'x-admin-token': token || '',
          },
        });
        const data = await response.json();
        if (response.ok) {
          setProduct(data.product);
        } else {
          throw new Error(data.error || 'Product not found');
        }
      } catch (error) {
        console.error('Error fetching product:', error);
        router.push('/admin/products');
      } finally {
        setIsLoadingData(false);
      }
    };

    if (token) {
      fetchProduct();
    }
  }, [isLoggedIn, params.id, router, token]);

  const handleSubmit = async (data: Partial<Product>, imageFile?: File | null) => {
    setIsLoading(true);
    try {
      // Exclude _id from the update payload
      const { _id, ...updateData } = data;

      const payload = new FormData();
      payload.append('product', JSON.stringify(updateData));

      if (imageFile) {
        payload.append('imageFile', imageFile);
      }

      const response = await fetch(`/api/admin/products/${params.id}`, {
        method: 'PUT',
        headers: {
          'x-admin-token': token || '',
        },
        body: payload,
      });

      if (response.ok) {
        alert('Product updated successfully!');
        router.push('/admin/products');
      } else {
        const error = await response.json();
        throw new Error(error.error || 'Failed to update product');
      }
    } catch (error) {
      console.error('Error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  if (!isLoggedIn) return null;

  if (isLoadingData) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </AdminLayout>
    );
  }

  if (!product) {
    return (
      <AdminLayout>
        <div>
          <Link
            href="/admin/products"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium mb-4"
          >
            <ArrowLeft size={20} />
            Back to Products
          </Link>
          <p className="text-red-600">Product not found</p>
        </div>
      </AdminLayout>
    );
  }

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
          <h1 className="text-4xl font-bold text-gray-900">Edit Product</h1>
        </div>

        <div className="bg-white rounded-lg shadow p-8">
          <ProductForm
            initialData={product}
            onSubmit={handleSubmit}
            isLoading={isLoading}
          />
        </div>
      </div>
    </AdminLayout>
  );
}
