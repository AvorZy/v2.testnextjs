'use client'

import React, { useState, FC } from 'react';
import { Search, ShoppingCart, Menu, X, ChevronRight, Star } from 'lucide-react';

interface Category {
  name: string;
  icon: string;
}

interface Product {
  name: string;
  price: string;
  oldPrice?: string;
  image: string;
  discount?: string;
  rating?: number;
}

const HomePage: FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const categories: Category[] = [
    { name: 'Laptop', icon: '💻' },
    { name: 'Gamepad', icon: '🎮' },
    { name: 'Headphones', icon: '🎧' },
    { name: 'Camera', icon: '📷' },
    { name: 'Smartphone', icon: '📱' },
    { name: 'Monitor', icon: '🖥️' }
  ];

  const flashSales: Product[] = [
    { name: 'Gaming Controller Red', price: '$99.99', oldPrice: '$129.99', image: '🎮', discount: '-23%' },
    { name: 'Gaming Keyboard RGB', price: '$79.99', oldPrice: '$99.99', image: '⌨️', discount: '-20%' },
    { name: 'Gaming Monitor 27"', price: '$349.99', oldPrice: '$449.99', image: '🖥️', discount: '-22%' },
    { name: 'Gaming Headset', price: '$129.99', oldPrice: '$169.99', image: '🎧', discount: '-24%' }
  ];

  const bestSelling: Product[] = [
    { name: 'Wireless Gaming Keyboard', price: '$89.99', rating: 4.5, image: '⌨️' },
    { name: '4K Gaming Monitor 32"', price: '$599.99', rating: 4.8, image: '🖥️' },
    { name: 'Pro Gaming Controller', price: '$109.99', rating: 4.6, image: '🎮' },
    { name: 'Professional Mic', price: '$199.99', rating: 4.7, image: '🎤' }
  ];

  const exploreProducts: Product[] = [
    { name: 'Studio Camera 4K', price: '$1,299.99', image: '📷' },
    { name: 'Gaming Laptop Pro', price: '$1,899.99', image: '💻' },
    { name: 'Gaming Laptop Ultimate', price: '$2,199.99', image: '💻' },
    { name: 'Ultimate Gaming PC', price: '$2,499.99', image: '🖥️' },
    { name: 'Premium Controller', price: '$149.99', image: '🎮' },
    { name: 'Curved Gaming Monitor', price: '$799.99', image: '🖥️' },
    { name: 'Advanced Gaming Monitor', price: '$899.99', image: '🖥️' },
    { name: 'Ultimate Gaming Monitor', price: '$1,099.99', image: '🖥️' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-4 py-16 md:py-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Up to 10% off Voucher</h1>
              <button className="bg-white text-purple-600 px-6 py-2 rounded font-semibold hover:bg-gray-100">
                Shop Now
              </button>
            </div>
            <div className="text-6xl">📱</div>
          </div>
        </div>
      </section>

      {/* Browse by Category */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Browse By Category</h2>
          <div className="flex gap-2">
            <button className="p-2 hover:bg-gray-100 rounded">←</button>
            <button className="p-2 hover:bg-gray-100 rounded">→</button>
          </div>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {categories.map((cat: Category, i: number) => (
            <div
              key={i}
              className="border border-gray-200 rounded-lg p-6 text-center hover:bg-red-500 hover:text-white hover:border-red-500 cursor-pointer transition"
            >
              <div className="text-4xl mb-2">{cat.icon}</div>
              <p className="font-medium">{cat.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Flash Sales */}
      <section className="max-w-7xl mx-auto px-4 py-12 border-t border-gray-200">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Flash Sales</h2>
            <div className="flex gap-2 mt-2 text-sm">
              <span className="bg-red-100 text-red-600 px-2 py-1 rounded">03</span>
              <span className="bg-red-100 text-red-600 px-2 py-1 rounded">23</span>
              <span className="bg-red-100 text-red-600 px-2 py-1 rounded">19</span>
              <span className="bg-red-100 text-red-600 px-2 py-1 rounded">56</span>
            </div>
          </div>
          <button className="text-red-500 hover:text-red-600 font-semibold">View All →</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {flashSales.map((item: Product, i: number) => (
            <div key={i} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition">
              <div className="relative">
                <div className="bg-gray-100 h-40 flex items-center justify-center text-5xl">
                  {item.image}
                </div>
                {item.discount && (
                  <span className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-semibold">
                    {item.discount}
                  </span>
                )}
              </div>
              <div className="p-4">
                <p className="text-sm text-gray-700 mb-2">{item.name}</p>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-lg font-bold text-red-500">{item.price}</span>
                  {item.oldPrice && (
                    <span className="text-sm text-gray-400 line-through">{item.oldPrice}</span>
                  )}
                </div>
                <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Music Experience Banner */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="bg-black text-white rounded-lg p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Enhance Your Music Experience</h2>
            <button className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600">
              Shop Now
            </button>
          </div>
          <div className="text-6xl">🎧</div>
        </div>
      </section>

      {/* Best Selling Products */}
      <section className="max-w-7xl mx-auto px-4 py-12 border-t border-gray-200">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Best Selling Products</h2>
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            View All
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {bestSelling.map((item: Product, i: number) => (
            <div key={i} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition">
              <div className="bg-gray-100 h-40 flex items-center justify-center text-5xl">
                {item.image}
              </div>
              <div className="p-4">
                <p className="text-sm text-gray-700 mb-2">{item.name}</p>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-lg font-bold text-red-500">{item.price}</span>
                  {item.rating && (
                    <>
                      <div className="flex">
                        {[...Array(5)].map((_, starIndex: number) => (
                          <Star
                            key={starIndex}
                            size={14}
                            className={
                              starIndex < Math.floor(item.rating as number)
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                            }
                          />
                        ))}
                      </div>
                      <span className="text-xs text-gray-500">({item.rating})</span>
                    </>
                  )}
                </div>
                <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Explore Our Products */}
      <section className="max-w-7xl mx-auto px-4 py-12 border-t border-gray-200">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Explore Our Products</h2>
          <div className="flex gap-2">
            <button className="p-2 hover:bg-gray-100 rounded">←</button>
            <button className="p-2 hover:bg-gray-100 rounded">→</button>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {exploreProducts.map((item: Product, i: number) => (
            <div key={i} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition">
              <div className="bg-gray-100 h-32 flex items-center justify-center text-4xl">
                {item.image}
              </div>
              <div className="p-3">
                <p className="text-xs md:text-sm text-gray-700 mb-2">{item.name}</p>
                <p className="font-bold text-red-500 text-sm">{item.price}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <button className="bg-blue-600 text-white px-12 py-2 rounded hover:bg-blue-700">
            View All Products
          </button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;