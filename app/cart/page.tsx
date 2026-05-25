'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { Trash2, Plus, Minus, ArrowLeft } from 'lucide-react';
import { ImageWithFallback } from '@/components/ImageWithFallback';

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, getTotalPrice, getTotalItems } =
    useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  if (items.length === 0) {
    return (
      <div className="max-w-[84rem] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Shopping Cart</h1>
          <p className="text-gray-600 text-lg mb-8">Your cart is empty</p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition"
          >
            <ArrowLeft size={20} />
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  const subtotal = getTotalPrice();
  const shipping = subtotal > 100 ? 0 : 10;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleCheckout = () => {
    setIsCheckingOut(true);
    // Simulate checkout process
    setTimeout(() => {
      alert('Checkout feature will be implemented with payment integration!');
      setIsCheckingOut(false);
    }, 1000);
  };

  return (
    <div className="max-w-[84rem] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md">
            {items.map((item, index) => (
              <div
                key={item.product._id}
                className={`p-4 md:p-6 flex flex-col sm:flex-row gap-4 md:gap-6 ${index !== items.length - 1 ? 'border-b' : ''}`}
              >
                {/* Product Image */}
                <Link href={`/products/${item.product._id}`} className="shrink-0">
                  <div className="relative w-20 h-20 md:w-24 md:h-24 bg-gray-100 rounded-lg overflow-hidden">
                    <ImageWithFallback
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      sizes="(max-width: 768px) 80px, 96px"
                      className="object-cover"
                      priority={index === 0}
                    />
                  </div>
                </Link>

                {/* Product Details and Controls - Responsive Layout */}
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4">
                    {/* Product Info */}
                    <div className="flex-1 min-w-0">
                      <Link href={`/products/${item.product._id}`}>
                        <h3 className="text-base md:text-lg font-semibold text-gray-900 hover:text-blue-600 transition line-clamp-2">
                          {item.product.name}
                        </h3>
                      </Link>
                      <p className="text-gray-600 text-sm mb-1">
                        {item.product.category}
                      </p>
                      <p className="text-gray-900 font-bold text-sm md:text-base">
                        ${item.product.price.toFixed(2)}
                      </p>
                    </div>

                    {/* Quantity and Delete on Mobile, Total on Desktop */}
                    <div className="flex items-center justify-between gap-2 sm:flex-col sm:items-end">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.product._id,
                              Math.max(1, item.quantity - 1)
                            )
                          }
                          className="p-1 border border-gray-300 rounded hover:bg-gray-100 text-gray-700"
                        >
                          <Minus size={14} />
                        </button>
                        <input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) =>
                            updateQuantity(
                              item.product._id,
                              Math.max(1, parseInt(e.target.value) || 1)
                            )
                          }
                          className="w-10 px-2 py-1 border border-gray-300 rounded text-center text-sm"
                        />
                        <button
                          onClick={() =>
                            updateQuantity(item.product._id, item.quantity + 1)
                          }
                          className="p-1 border border-gray-300 rounded hover:bg-gray-100 text-gray-700"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      {/* Total for this item - hide on small screens */}
                      <p className="hidden sm:block text-right font-bold text-gray-900">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>

                  {/* Total on Mobile */}
                  <div className="flex items-center justify-between mt-3 sm:hidden pt-3 border-t border-gray-200">
                    <span className="text-gray-600 text-sm">Total:</span>
                    <p className="font-bold text-gray-900">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>

                {/* Remove Button */}
                <button
                  onClick={() => removeFromCart(item.product._id)}
                  className="text-red-600 hover:text-red-800 transition self-start sm:self-end"
                  aria-label="Remove from cart"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
          </div>

          {/* Continue Shopping */}
          <div className="mt-6">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold transition"
            >
              <ArrowLeft size={20} />
              Continue Shopping
            </Link>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>

            <div className="space-y-3 mb-6 border-b pb-6 text-sm md:text-base">
              <div className="flex justify-between text-gray-700">
                <span>Subtotal ({getTotalItems()} items)</span>
                <span className="font-semibold">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Shipping</span>
                <span className="font-semibold">
                  {shipping === 0 ? (
                    <span className="text-green-600">Free</span>
                  ) : (
                    `$${shipping.toFixed(2)}`
                  )}
                </span>
              </div>
              {shipping > 0 && (
                <p className="text-xs md:text-sm text-green-600">
                  Free shipping on orders over $100
                </p>
              )}
              <div className="flex justify-between text-gray-700">
                <span>Tax (8%)</span>
                <span className="font-semibold">${tax.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex justify-between text-lg md:text-xl font-bold text-gray-900 mb-6">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <button
              onClick={handleCheckout}
              disabled={isCheckingOut}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-3 rounded-lg transition mb-3 text-sm md:text-base"
            >
              {isCheckingOut ? 'Processing...' : 'Proceed to Checkout'}
            </button>

            <button
              className="w-full border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-bold py-3 rounded-lg transition text-sm md:text-base"
            >
              Save for Later
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
