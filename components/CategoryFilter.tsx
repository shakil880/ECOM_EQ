'use client';

import React from 'react';

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string | null;
  onCategoryChange: (category: string | null) => void;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  categories,
  selectedCategory,
  onCategoryChange,
}) => {
  return (
    <div className="h-fit rounded-2xl border border-slate-100 bg-white/90 p-5 shadow-lg backdrop-blur sm:p-6">
      <h3 className="mb-4 text-lg font-semibold text-gray-900">Categories</h3>

      <button
        onClick={() => onCategoryChange(null)}
        className={`mb-2 w-full rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
          selectedCategory === null
            ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
            : 'bg-slate-50 text-gray-700 hover:bg-slate-100'
        }`}
      >
        All Categories
      </button>

      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`mb-2 w-full rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
            selectedCategory === category
              ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
              : 'bg-slate-50 text-gray-700 hover:bg-slate-100'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};
