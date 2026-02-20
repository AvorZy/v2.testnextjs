"use client";

import { Mail, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#0F1E9C] text-white py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-5 gap-8">
        {/* Exclusive */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Exclusive</h2>
          <p className="mb-2 font-medium">Subscribe</p>
          <p className="text-sm mb-4 opacity-90">Get 10% off your first order</p>
          <div className="flex border border-white rounded overflow-hidden w-fit">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-transparent px-3 py-2 text-sm outline-none"
            />
            <button className="bg-white text-[#0F1E9C] px-3 hover:bg-gray-100 transition">
              <Mail size={18} />
            </button>
          </div>
        </div>

        {/* Support */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Support</h2>
          <p className="text-sm mb-2">111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.</p>
          <p className="text-sm mb-2">exclusive@gmail.com</p>
          <p className="text-sm mb-2">+88015-88888-9999</p>
        </div>

        {/* Account */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Account</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/account" className="hover:underline">My Account</a>
            </li>
            <li>
              <a href="/login" className="hover:underline">Login / Register</a>
            </li>
            <li>
              <a href="/cart" className="hover:underline">Cart</a>
            </li>
            <li>
              <a href="/wishlist" className="hover:underline">Wishlist</a>
            </li>
            <li>
              <a href="/shop" className="hover:underline">Shop</a>
            </li>
          </ul>
        </div>

        {/* Quick Link */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Quick Link</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/privacy" className="hover:underline">Privacy Policy</a>
            </li>
            <li>
              <a href="/terms" className="hover:underline">Terms Of Use</a>
            </li>
            <li>
              <a href="/faq" className="hover:underline">FAQ</a>
            </li>
            <li>
              <a href="/contact" className="hover:underline">Contact</a>
            </li>
          </ul>
        </div>

        {/* Download App */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Download App</h2>
          <p className="text-xs mb-2 opacity-90">Save $3 with App New User Only</p>
          <div className="flex space-x-2 mb-4">
            <div className="bg-black p-2 rounded">
              <Image src="/qrcode.png" alt="QR Code" width={80} height={80} className="rounded" />
            </div>
            <div className="flex flex-col justify-between">
              <a href="#" className="block">
                <Image src="/googleplay.png" alt="Google Play" width={100} height={30} />
              </a>
              <a href="#" className="block">
                <Image src="/appstore.png" alt="App Store" width={100} height={30} />
              </a>
            </div>
          </div>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-gray-300">
              <Facebook size={20} />
            </a>
            <a href="#" className="hover:text-gray-300">
              <Twitter size={20} />
            </a>
            <a href="#" className="hover:text-gray-300">
              <Instagram size={20} />
            </a>
            <a href="#" className="hover:text-gray-300">
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 pt-8 mt-8 border-t border-blue-800">
        <p className="text-center text-sm opacity-80">© 2023 Exclusive. All rights reserved.</p>
      </div>
    </footer>
  );
}