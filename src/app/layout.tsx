"use client";

import { usePathname } from "next/navigation";
import Header from "../components/users/Header";
import Footer from "../components/users/Footer";
import Sidebar from "../components/admin/Sidebar";
import Topbar from "../components/admin/Topbar";
import "./globals.css";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminPath = pathname?.startsWith("/admin");

  // Dynamic body class depending on layout type
  const bodyClass = isAdminPath
    ? "bg-gray-50 dark:bg-gray-900"
    : "bg-white text-gray-900";

  return (
    <html lang="en">
      <head />
      <body className={`min-h-screen antialiased transition-colors ${bodyClass}`}>
        {/* 🌐 Admin Section */}
        {isAdminPath ? (
          <div className="flex min-h-screen">
            {/* Sidebar */}
            <aside className="hidden sm:block fixed left-0 top-0 h-full w-64 border-r border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 z-40">
              <Sidebar />
            </aside>

            {/* Main Area */}
            <div className="flex flex-col flex-1 sm:ml-64">
              {/* Topbar */}
              <header className="sticky top-0 z-30 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                <Topbar />
              </header>

              {/* Page Content */}
              <main className="flex-1 p-6 overflow-y-auto">{children}</main>
            </div>
          </div>
        ) : (
          /* 🌐 User Section */
          <div className="flex flex-col min-h-screen bg-white text-gray-900">
            <Header />
            <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8">
              {children}
            </main>
            <Footer />
          </div>
        )}
      </body>
    </html>
  );
}
