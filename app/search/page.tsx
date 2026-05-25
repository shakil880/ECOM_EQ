'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ProductGrid } from '@/components/ProductGrid';
import { ArrowLeft } from 'lucide-react';
import { LoadingSpinner } from '@/components/UI';
import { Product } from '@/types';

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      // clear results when query is empty
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setResults([]);
      return;
    }

    const fetchResults = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/products?search=${encodeURIComponent(query)}`);
        if (response.ok) {
          const data = await response.json();
          setResults(data.products || []);
        } else {
          setResults([]);
        }
      } catch (error) {
        console.error('Search failed:', error);
        setResults([]);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [query]);

  return (
    <div className="max-w-[84rem] mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page Header */}
      <div className="mb-8">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold mb-4 transition"
        >
          <ArrowLeft size={20} />
          Back to Products
        </Link>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Search Results</h1>
        {query && (
          <p className="text-gray-600 text-lg">
            {results.length} result{results.length !== 1 ? 's' : ''} found for &quot;
            <span className="font-semibold">{query}</span>&quot;
          </p>
        )}
      </div>

      {/* Results */}
      {loading ? (
        <div className="flex justify-center py-12">
          <LoadingSpinner />
        </div>
      ) : results.length > 0 ? (
        <ProductGrid products={results} />
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg mb-4">No products found.</p>
          <p className="text-gray-600 mb-6">
            {query
              ? `Try searching for different keywords or browse our categories.`
              : 'Enter a search term to find products.'}
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition"
          >
            Browse All Products
          </Link>
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <SearchContent />
    </Suspense>
  );
}
