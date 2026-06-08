'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { ProductGrid } from '@/components/ProductGrid';
import { CategoryFilter } from '@/components/CategoryFilter';
import { Product, Category } from '@/types';

export default function ProductsPage() {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'newest' | 'price-low' | 'price-high' | 'rating'>(
    'newest'
  );

  // Fetch products and categories on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);

        // Fetch products
        const productsRes = await fetch('/api/products');
        const productsData = await productsRes.json();
        setAllProducts(productsData.products || []);

        // Fetch categories from backend
        const categoriesRes = await fetch('/api/categories');
        const categoriesData = await categoriesRes.json();
        const cats: Category[] = Array.isArray(categoriesData)
          ? categoriesData
          : categoriesData.categories || [];
        setCategories(cats.map((c) => c.name));
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let products = allProducts;

    // Filter by category
    if (selectedCategory) {
      products = products.filter(
        (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // Sort products
    switch (sortBy) {
      case 'price-low':
        return [...products].sort((a, b) => a.price - b.price);
      case 'price-high':
        return [...products].sort((a, b) => b.price - a.price);
      case 'rating':
        return [...products].sort((a, b) => b.rating - a.rating);
      case 'newest':
      default:
        return products;
    }
  }, [allProducts, selectedCategory, sortBy]);

  return (
    <div className="max-w-[84rem] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Our Products</h1>
        <p className="text-gray-600">
          Discover our wide range of premium tech equipment and accessories
        </p>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* Sidebar */}
        <div className="order-2 lg:order-1 lg:col-span-1">
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />

          {/* Sort Options */}
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 mt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Sort By</h3>
            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(
                  e.target.value as 'newest' | 'price-low' | 'price-high' | 'rating'
                )
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="newest">Newest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Products */}
        <div className="order-1 lg:order-2 lg:col-span-3">
          {/* Results Count */}
          <div className="mb-6 text-sm sm:text-base text-gray-600">
            Showing {filteredProducts.length} product
            {filteredProducts.length !== 1 ? 's' : ''}
            {selectedCategory && ` in ${selectedCategory}`}
          </div>

          {/* Product Grid */}
          <ProductGrid products={filteredProducts} isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
}
