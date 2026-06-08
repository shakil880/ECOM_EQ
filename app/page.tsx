'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ProductGrid } from '@/components/ProductGrid';
import { CategoryShowcase } from '@/components/CategoryShowcase';
import { Product } from '@/types';
import { ChevronRight, Zap, Shield, RotateCcw } from 'lucide-react';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const response = await fetch('/api/products?featured=true');
        const data = await response.json();
        setFeaturedProducts(data.products || []);
      } catch (error) {
        console.error('Error fetching featured products:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchFeaturedProducts();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-96 w-full bg-linear-to-r from-blue-600 to-blue-800 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute w-96 h-96 bg-white rounded-full -top-48 -right-48"></div>
          <div className="absolute w-96 h-96 bg-white rounded-full -bottom-48 -left-48"></div>
        </div>

        <div className="relative max-w-[84rem] mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Welcome to EquipHub
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Discover premium tech equipment and accessories for professionals
              and enthusiasts
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-white text-blue-600 hover:bg-gray-100 font-bold py-3 px-8 rounded-lg transition"
            >
              Shop Now
              <ChevronRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="relative max-w-[84rem] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="absolute inset-x-4 sm:inset-x-8 top-10 h-32 rounded-4xl bg-linear-to-r from-sky-100 via-blue-100 to-cyan-100 blur-3xl opacity-70 pointer-events-none" />

        <div className="relative mb-12 flex flex-col gap-3">
          <span className="inline-flex w-fit items-center rounded-full border border-slate-200 bg-white/80 px-4 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-slate-600 shadow-sm backdrop-blur">
            Handpicked for you
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-gray-900">
            Featured Products
          </h2>
          <p className="max-w-2xl text-sm sm:text-base text-gray-600">
            Check out our best-selling items
          </p>
        </div>
        <ProductGrid products={featuredProducts} isLoading={isLoading} />

        <div className="mt-12 text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-2xl bg-linear-to-r from-blue-600 to-cyan-500 px-8 py-3.5 font-semibold text-white shadow-lg shadow-blue-500/20 transition duration-300 hover:from-blue-700 hover:to-cyan-600"
          >
            View All Products
            <ChevronRight size={20} />
          </Link>
        </div>
      </section>

      {/* Category Showcase */}
      <CategoryShowcase />

      {/* Features Section */}
      <section className="relative overflow-hidden py-16 sm:py-20">
        <div className="absolute inset-0 bg-linear-to-b from-slate-50 via-white to-slate-50" />
        <div className="absolute left-0 top-10 h-56 w-56 rounded-full bg-sky-200/40 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-indigo-200/40 blur-3xl" />

        <div className="relative max-w-[84rem] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-slate-600 shadow-sm">
              Why shop with us
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-black tracking-tight text-gray-900">
              Why Choose EquipHub?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-gray-600">
              Built for fast decisions, smooth checkout, and a polished buying experience.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-8">
            {/* Feature 1 */}
            <div className="group relative overflow-hidden rounded-3xl border border-white/70 bg-white/80 p-6 sm:p-8 text-center shadow-[0_12px_35px_rgba(15,23,42,0.08)] backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.14)]">
              <div className="absolute inset-0 bg-linear-to-br from-blue-50 via-transparent to-cyan-50 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="relative mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-blue-600 to-cyan-500 shadow-lg shadow-blue-500/20 ring-1 ring-white/70">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <h3 className="relative text-xl font-bold text-gray-900 mb-2">
                Fast Shipping
              </h3>
              <p className="relative text-sm sm:text-base leading-6 text-gray-600">
                Quick and reliable delivery to your doorstep
              </p>
            </div>

            {/* Feature 2 */}
            <div className="group relative overflow-hidden rounded-3xl border border-white/70 bg-white/80 p-6 sm:p-8 text-center shadow-[0_12px_35px_rgba(15,23,42,0.08)] backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.14)]">
              <div className="absolute inset-0 bg-linear-to-br from-emerald-50 via-transparent to-teal-50 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="relative mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-emerald-600 to-teal-500 shadow-lg shadow-emerald-500/20 ring-1 ring-white/70">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="relative text-xl font-bold text-gray-900 mb-2">
                Secure Checkout
              </h3>
              <p className="relative text-sm sm:text-base leading-6 text-gray-600">
                Safe and encrypted payment processing
              </p>
            </div>

            {/* Feature 3 */}
            <div className="group relative overflow-hidden rounded-3xl border border-white/70 bg-white/80 p-6 sm:p-8 text-center shadow-[0_12px_35px_rgba(15,23,42,0.08)] backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.14)]">
              <div className="absolute inset-0 bg-linear-to-br from-violet-50 via-transparent to-fuchsia-50 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="relative mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-violet-600 to-fuchsia-500 shadow-lg shadow-violet-500/20 ring-1 ring-white/70">
                <RotateCcw className="h-8 w-8 text-white" />
              </div>
              <h3 className="relative text-xl font-bold text-gray-900 mb-2">
                Easy Returns
              </h3>
              <p className="relative text-sm sm:text-base leading-6 text-gray-600">
                30-day hassle-free return policy
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="max-w-[84rem] mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="relative overflow-hidden bg-linear-to-br from-blue-600 via-blue-700 to-blue-900 rounded-2xl p-8 md:p-16 text-white text-center shadow-2xl">
          {/* Decorative background elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400 rounded-full opacity-10 -mr-48 -mt-48"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-400 rounded-full opacity-10 -ml-48 -mb-48"></div>
          
          {/* Content */}
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-3 tracking-tight">
              Join Our Community
            </h2>
            <p className="text-lg md:text-xl mb-10 opacity-95 max-w-2xl mx-auto">
              Get exclusive deals and updates on new products delivered straight to your inbox
            </p>
            
            <form className="max-w-lg mx-auto flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 rounded-xl text-gray-900 font-medium placeholder-gray-400 bg-white bg-opacity-95 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 focus:bg-opacity-100 transition shadow-xl hover:bg-opacity-100"
                required
              />
              <button
                type="submit"
                className="bg-white text-blue-600 hover:bg-blue-50 font-bold px-8 md:px-12 py-4 rounded-xl transition shadow-xl hover:shadow-2xl transform hover:scale-105 duration-200 whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>

    </div>
  );
}
