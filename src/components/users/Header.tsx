"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Search, ShoppingCart, Heart, User, Menu, X, Bell, LogOut } from "lucide-react";
import { useAuthStore } from "../../lib/store/authStore";
import { useRouter } from "next/navigation";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const logout = useAuthStore((state) => state.logout);
  const checkAuth = useAuthStore((state) => state.checkAuth);
  const startSessionWatch = useAuthStore((state) => state.startSessionWatch);
  const router = useRouter();

  // Check auth status on mount and start session watcher
  useEffect(() => {
    checkAuth(); // initial auth check
    
    // Start session watch will be automatically started by checkAuth if user is authenticated
    // But we can also start it here as backup
    const cleanup = startSessionWatch();
    
    // Cleanup on unmount
    return () => {
      cleanup(); // or stopSessionWatch()
    };
  }, [checkAuth, startSessionWatch]);

  const notificationCount = 0;
  const favoriteCount = 0;
  const cartCount = 0;

  const handleLogout = async () => {
    await logout();
    setShowLogoutModal(false);
    router.push("/");
  };
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">E</span>
              </div>
              <span className="text-xl font-bold text-gray-900">Exclusive</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-900 hover:text-blue-500 font-medium">
              Home
            </Link>
            <Link href="/shop" className="text-gray-900 hover:text-blue-500 font-medium">
              Shop
            </Link>
            <Link href="/about" className="text-gray-900 hover:text-blue-500 font-medium">
              About
            </Link>
            <Link href="/contact" className="text-gray-900 hover:text-blue-500 font-medium">
              Contact
            </Link>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex items-center relative">
            <input
              type="text"
              placeholder="Search products..."
              className="pl-3 pr-10 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
            />
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          </div>

          {/* Right Icons */}
          <div className="flex items-center space-x-4">
            {/* Wishlist */}
            <Link href="/wishlist" className="text-gray-700 hover:text-blue-500 relative">
              <Heart className="h-5 w-5" />
              {favoriteCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                  {favoriteCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link href="/cart" className="text-gray-700 hover:text-blue-500 relative">
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Notifications */}
            <Link href="/notifications" className="text-gray-700 hover:text-blue-500 relative">
              <Bell className="h-5 w-5" />
              {notificationCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                  {notificationCount}
                </span>
              )}
            </Link>

            {/* User Menu */}
            <div className="relative">
              {isAuthenticated ? (
                <button
                  onClick={() => setShowLogoutModal(!showLogoutModal)}
                  className="flex items-center text-gray-700 hover:text-blue-500"
                >
                  <User className="h-5 w-5" />
                  <span className="ml-1 text-sm hidden lg:inline-block">
                    {user?.username || "Account"}
                  </span>
                </button>
              ) : (
                <Link href="/auth/login" className="flex items-center text-gray-700 hover:text-blue-500">
                  <User className="h-5 w-5" />
                  <span className="ml-1 text-sm hidden lg:inline-block">Login</span>
                </Link>
              )}

              {/* Logout Modal */}
              {showLogoutModal && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10 border border-gray-200">
                  <Link
                    href="/profile"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Profile
                  </Link>
                  <Link
                    href="/orders"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Orders
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </button>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-700 hover:text-blue-500"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex items-center relative mb-4">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full pl-3 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
              />
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            </div>
            <div className="space-y-3">
              <Link
                href="/"
                className="block text-gray-900 hover:text-blue-500 font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/shop"
                className="block text-gray-900 hover:text-blue-500 font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Shop
              </Link>
              <Link
                href="/about"
                className="block text-gray-900 hover:text-blue-500 font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/contact"
                className="block text-gray-900 hover:text-blue-500 font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}