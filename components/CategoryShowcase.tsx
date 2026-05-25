'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Category } from '@/types';
import { LoadingSpinner } from '@/components/UI';

type UICategory = Category & { bgColor: string; emoji: string };

export const CategoryShowcase: React.FC = () => {
  const [categories, setCategories] = useState<UICategory[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const res = await fetch('/api/categories');
        if (!res.ok) {
          setCategories([]);
          return;
        }
        const data = await res.json();
        const cats: Category[] = Array.isArray(data) ? data : data.categories || [];

        const colors = ['#1e40af', '#7c3aed', '#0d9488', '#f97316', '#b91c1c'];
        const emojis = ['🎧', '⌚', '💼', '🖥️', '🎮'];

        const mapped: UICategory[] = cats.map((c, i) => ({
          ...c,
          bgColor: colors[i % colors.length],
          emoji: emojis[i % emojis.length],
        }));

        setCategories(mapped);
      } catch (err) {
        console.error('Failed to load categories', err);
        setCategories([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return (
    <section className="relative max-w-[84rem] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="absolute inset-x-4 sm:inset-x-8 top-10 h-32 rounded-4xl bg-linear-to-r from-sky-100 via-indigo-100 to-emerald-100 blur-3xl opacity-70 pointer-events-none" />

      <div className="relative mb-12 sm:mb-14 flex flex-col gap-3">
        <span className="inline-flex w-fit items-center rounded-full border border-blue-200 bg-white/80 px-4 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-blue-700 shadow-sm backdrop-blur">
          Curated Collections
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-gray-900">
          Shop by Category
        </h2>
        <p className="max-w-2xl text-sm sm:text-base text-gray-600">
          Explore our wide range of tech products
        </p>
      </div>

      {loading ? (
        <div className="flex justify-center py-8 relative">
          <LoadingSpinner />
        </div>
      ) : (
        <div className="relative grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6 xl:gap-8">
          {categories.map((cat) => (
            <Link
              key={cat._id || cat.name}
              href={`/products?category=${encodeURIComponent(cat.name)}`}
              className="group block h-full overflow-hidden rounded-3xl border border-white/60 bg-white/75 shadow-[0_10px_30px_rgba(15,23,42,0.08)] backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.14)]"
            >
              <div
                className="relative flex h-full min-h-70 flex-col justify-between overflow-hidden p-6 sm:p-7 transition-transform duration-300 group-hover:scale-[1.02]"
                style={{ backgroundColor: cat.bgColor }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.28),transparent_34%),linear-gradient(160deg,rgba(255,255,255,0.12),rgba(255,255,255,0))]" />
                <div className="relative flex items-start justify-between gap-4">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-3xl shadow-lg ring-1 ring-white/25 backdrop-blur-sm sm:h-16 sm:w-16 sm:text-4xl">
                    {cat.emoji}
                  </div>
                  <span className="rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur-sm">
                    Explore
                  </span>
                </div>
                <div className="relative mt-8 space-y-3">
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white drop-shadow-sm">
                    {cat.name}
                  </h3>
                  <p className="max-w-sm text-sm sm:text-base leading-6 text-white/85">
                    {cat.description || 'Discover handpicked products in this collection.'}
                  </p>
                </div>
                <div className="relative mt-8 flex items-center justify-between text-white/90">
                  <span className="text-sm font-medium">Browse collection</span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-lg transition group-hover:bg-white/25">
                    →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
};
