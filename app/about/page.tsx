'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight, Award, Users, Target } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-linear-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-[84rem] mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-4">About EquipHub</h1>
          <p className="text-xl opacity-90">Your trusted destination for premium tech equipment and accessories</p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="max-w-[84rem] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-gray-600 text-lg mb-4">
              At EquipHub, we believe that everyone deserves access to high-quality tech equipment and accessories. Our mission is to provide professionals, enthusiasts, and everyday users with the best products at fair prices.
            </p>
            <p className="text-gray-600 text-lg">
              We carefully curate our collection to ensure that every product meets our strict quality standards. Your satisfaction is our top priority.
            </p>
          </div>
          <div className="bg-blue-50 rounded-lg p-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Target className="text-blue-600 shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-bold text-gray-900">Quality First</h3>
                  <p className="text-gray-600 text-sm">We only stock products that meet our high standards</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Users className="text-blue-600 shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-bold text-gray-900">Customer Focused</h3>
                  <p className="text-gray-600 text-sm">Your needs drive every decision we make</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Award className="text-blue-600 shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-bold text-gray-900">Best Prices</h3>
                  <p className="text-gray-600 text-sm">Competitive pricing without compromising quality</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-[84rem] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
              <p className="text-gray-600">Products Available</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">10K+</div>
              <p className="text-gray-600">Happy Customers</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">24/7</div>
              <p className="text-gray-600">Customer Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="max-w-[84rem] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Why Choose Us?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-md border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-3">Fast Shipping</h3>
            <p className="text-gray-600">We partner with reliable shipping providers to get your orders to you quickly and safely.</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-3">Expert Curation</h3>
            <p className="text-gray-600">Our team of tech experts carefully selects every product to ensure quality and value.</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-3">Money-Back Guarantee</h3>
            <p className="text-gray-600">Not satisfied? We offer a hassle-free return policy for your peace of mind.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="max-w-[84rem] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Shop?</h2>
          <p className="text-xl mb-8 opacity-90">Explore our collection of premium tech equipment today</p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-white text-blue-600 hover:bg-gray-100 font-bold py-3 px-8 rounded-lg transition"
          >
            Browse Products
            <ChevronRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
