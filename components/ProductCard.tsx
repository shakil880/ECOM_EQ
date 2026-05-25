import React from 'react';
import Link from 'next/link';
import { Product } from '@/types';
import { Star } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';
import { useCart } from '@/context/CartContext';

interface ProductCardProps {
  product: Product;
  onAddToCart?: () => void;
  imagePriority?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  imagePriority = false,
}) => {
  const { items } = useCart();
  const discountPercent = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : 0;
  const isInCart = items.some((item) => item.product._id === product._id);

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/70 bg-white/85 shadow-[0_12px_35px_rgba(15,23,42,0.08)] backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.14)]">
      {/* Image Container */}
      <Link
        href={`/products/${product._id}`}
        className="relative block aspect-square overflow-hidden bg-linear-to-br from-slate-100 via-white to-slate-200"
      >
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={imagePriority}
        />

        <div className="absolute inset-0 bg-linear-to-t from-black/35 via-black/0 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

        <div className="absolute left-3 top-3 flex items-center gap-2">
          {discountPercent > 0 && (
            <div className="rounded-full bg-red-500 px-3 py-1 text-xs font-bold text-white shadow-lg shadow-red-500/20">
              -{discountPercent}%
            </div>
          )}
          {product.featured && (
            <div className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700 shadow-lg backdrop-blur">
              Featured
            </div>
          )}
        </div>

        {!product.inStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/45 backdrop-blur-[1px]">
            <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-gray-900 shadow-xl">
              Out of Stock
            </span>
          </div>
        )}

        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-medium text-white">
          <span className="rounded-full bg-white/15 px-3 py-1 backdrop-blur">
            {product.category}
          </span>
          <span className="rounded-full bg-white/15 px-3 py-1 backdrop-blur">
            View details
          </span>
        </div>
      </Link>

      {/* Content Container */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500 mb-3">
          {product.category}
        </p>

        {/* Product Name */}
        <Link href={`/products/${product._id}`}>
          <h3 className="text-lg sm:text-xl font-bold tracking-tight text-gray-900 hover:text-blue-600 transition line-clamp-2 mb-2">
            {product.name}
          </h3>
        </Link>

        {/* Description */}
        <p className="text-sm leading-6 text-gray-600 line-clamp-2 mb-4 flex-1">
          {product.description}
        </p>

        {/* Rating */}
        <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                className={
                  i < Math.round(product.rating)
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'text-gray-300'
                }
              />
            ))}
            <span className="ml-1 min-w-0 text-xs font-medium text-gray-600">
              {product.rating.toFixed(1)} ({product.reviews})
            </span>
          </div>
          <span className="w-fit shrink-0 whitespace-nowrap rounded-full bg-slate-100 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-600 sm:text-[11px]">
            {product.inStock ? 'Ready to ship' : 'Unavailable'}
          </span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-5">
          <span className="text-2xl font-black tracking-tight text-gray-900">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-sm font-medium text-gray-400 line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={onAddToCart}
          disabled={!product.inStock}
          className="w-full rounded-2xl bg-linear-to-r from-blue-600 to-cyan-500 px-4 py-3 font-semibold text-white shadow-lg shadow-blue-500/20 transition duration-300 hover:from-blue-700 hover:to-cyan-600 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:bg-none disabled:text-gray-600 disabled:shadow-none"
        >
          {product.inStock ? (isInCart ? '✓ Added to Cart' : 'Add to Cart') : 'Out of Stock'}
        </button>
      </div>
    </div>
  );
};
