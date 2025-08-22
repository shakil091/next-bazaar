"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { usePathname } from "next/navigation";

import { FiHeart, FiShoppingCart } from "react-icons/fi";

export default function Navbar() {
  const { data: session } = useSession();
  const pathname = usePathname();

  console.log(process.env.MONGODB_URI);

  if (pathname.startsWith("/dashboard")) return null;

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex-shrink-0">
          <Link href="/" className="text-2xl font-bold text-orange-600">
            NEXT-BAZAAR
          </Link>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex gap-x-8 text-gray-600 font-medium">
          <Link href="/" className="hover:text-orange-600 transition-colors">
            Home
          </Link>
          <Link
            href="/products"
            className="hover:text-orange-600 transition-colors"
          >
            Products
          </Link>
          {session && (
            <Link
              href="/dashboard/add-product"
              className="hover:text-orange-600 transition-colors"
            >
              Add Product
            </Link>
          )}
          <Link
            href="/about"
            className="hover:text-orange-600 transition-colors"
          >
            About
          </Link>
        </div>

        {/* Icons and Auth */}
        <div className="flex items-center gap-x-5">
          <button className="text-gray-700 hover:text-orange-600">
            <FiHeart size={24} />
          </button>
          <button className="text-gray-700 hover:text-orange-600">
            <FiShoppingCart size={24} />
          </button>

          {session ? (
            <div className="flex items-center gap-x-3 ml-2">
              <span className="font-medium text-gray-700 hidden sm:block">
                Hi, {session.user?.name?.split(" ")[0]}
              </span>
              <button
                onClick={() => signOut()}
                className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition-colors text-sm font-semibold"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="ml-2 bg-orange-600 text-white px-6 py-2 rounded-md hover:bg-[#EE4429] transition-colors font-semibold"
            >
              Login
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
