'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { Star, Truck, Shield, RotateCcw } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';

interface ProductDetailProps {
  product: Product;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ product }) => {
  const [quantity, setQuantity] = useState(1);
  const { addToCart, items } = useCart();

  const productImages = Array.isArray(product.images)
    ? product.images.filter((image): image is string => Boolean(image && image.trim()))
    : [];

  const mainImage = (() => {
    if (product.image && product.image.trim().startsWith('/uploads/')) {
      return product.image.trim();
    }

    const latestGalleryImage = productImages.at(-1);
    if (latestGalleryImage) {
      return latestGalleryImage;
    }

    return product.image?.trim() || '';
  })();
  const isInCart = items.some((item) => item.product._id === product._id);

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleQuantityChange = (value: number) => {
    if (value > 0) {
      setQuantity(value);
    }
  };

  const discountPercent = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : 0;

  return (
    <div className="max-w-[84rem] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex mb-8 text-sm">
        <Link href="/" className="text-blue-600 hover:underline">
          Home
        </Link>
        <span className="mx-2 text-gray-400">/</span>
        <Link href="/products" className="text-blue-600 hover:underline">
          Products
        </Link>
        <span className="mx-2 text-gray-400">/</span>
        <span className="text-gray-600">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Image Gallery */}
        <div>
          {/* Main Image */}
          <div className="relative mb-4 bg-gray-100 rounded-lg overflow-hidden aspect-square">
            <ImageWithFallback
              src={mainImage}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
            {discountPercent > 0 && (
              <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded font-bold">
                -{discountPercent}%
              </div>
            )}
          </div>

        </div>

        {/* Product Information */}
        <div className="flex flex-col">
          {/* Category */}
          <p className="text-sm text-gray-500 uppercase tracking-wider mb-2">
            {product.category}
          </p>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-6">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  className={
                    i < Math.round(product.rating)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-300'
                  }
                />
              ))}
            </div>
            <span className="text-gray-600">
              {product.rating} out of 5 ({product.reviews} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-4xl font-bold text-gray-900">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-xl text-gray-400 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          {/* Description */}
          <p className="text-gray-700 text-lg mb-6 leading-relaxed">
            {product.description}
          </p>

          {/* SKU */}
          {product.sku && (
            <p className="text-sm text-gray-500 mb-6">
              <span className="font-semibold">SKU:</span> {product.sku}
            </p>
          )}

          {/* Stock Status */}
          <div className="mb-6">
            {product.inStock ? (
              <p className="text-green-600 font-semibold">✓ In Stock</p>
            ) : (
              <p className="text-red-600 font-semibold">Out of Stock</p>
            )}
          </div>

          {/* Quantity Selector */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Quantity
            </label>
            <div className="flex items-center gap-4">
              <button
                onClick={() => handleQuantityChange(quantity - 1)}
                className="p-2 border border-gray-300 rounded hover:bg-gray-100"
              >
                −
              </button>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
                className="w-16 px-3 py-2 border border-gray-300 rounded text-center"
              />
              <button
                onClick={() => handleQuantityChange(quantity + 1)}
                className="p-2 border border-gray-300 rounded hover:bg-gray-100"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`w-full py-3 px-6 rounded-lg font-semibold text-white text-lg transition mb-3 ${
              isInCart
                ? 'bg-green-600'
                : product.inStock
                  ? 'bg-blue-600 hover:bg-blue-700'
                  : 'bg-gray-400 cursor-not-allowed'
            }`}
          >
            {isInCart ? '✓ Added to Cart' : 'Add to Cart'}
          </button>

          {/* Continue Shopping */}
          <Link
            href="/products"
            className="w-full py-3 px-6 rounded-lg font-semibold text-blue-600 border-2 border-blue-600 hover:bg-blue-50 transition text-center"
          >
            Continue Shopping
          </Link>

          {/* Features */}
          <div className="mt-8 grid grid-cols-3 gap-4 border-t pt-8">
            <div className="flex flex-col items-center text-center">
              <Truck className="text-blue-600 mb-2" size={24} />
              <p className="text-sm font-semibold text-gray-900">Fast Shipping</p>
              <p className="text-xs text-gray-500">Quick delivery</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <Shield className="text-blue-600 mb-2" size={24} />
              <p className="text-sm font-semibold text-gray-900">Secure Payment</p>
              <p className="text-xs text-gray-500">Protected</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <RotateCcw className="text-blue-600 mb-2" size={24} />
              <p className="text-sm font-semibold text-gray-900">Easy Returns</p>
              <p className="text-xs text-gray-500">30-day policy</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
