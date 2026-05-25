import React from 'react';
import { Product } from '@/types';
import { ProductCard } from './ProductCard';
import { useCart } from '@/context/CartContext';

interface ProductGridProps {
  products: Product[];
  isLoading?: boolean;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  isLoading = false,
}) => {
  const { addToCart } = useCart();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-2 xl:gap-6 2xl:grid-cols-3 2xl:gap-7">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="aspect-square animate-pulse rounded-3xl bg-gray-200" />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No products found.</p>
      </div>
    );
  }

  // Center products nicely when less than 4
  const shouldCenter = products.length < 4;

  return (
    <div
      className={
        shouldCenter
          ? 'flex flex-wrap justify-center gap-5 sm:gap-6 lg:gap-7'
          : 'grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-2 xl:gap-6 2xl:grid-cols-3 2xl:gap-7'
      }
    >
      {products.map((product) => (
        <div
          key={product._id}
          className={shouldCenter ? 'w-full sm:w-[26rem] lg:w-[30rem]' : ''}
        >
          <ProductCard
            product={product}
            onAddToCart={() => addToCart(product, 1)}
            imagePriority={products.indexOf(product) < 4}
          />
        </div>
      ))}
    </div>
  );
};
