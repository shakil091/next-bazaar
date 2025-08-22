"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { usePathname } from "next/navigation";
import {
  FiHeart,
  FiShoppingCart,
  FiMenu,
  FiX,
  FiGrid,
  FiLogOut,
} from "react-icons/fi";

export default function Navbar() {
  const { data: session } = useSession();
  const pathname = usePathname();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  const profileMenuRef = useRef(null);

  if (pathname.startsWith("/dashboard")) {
    return null;
  }

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target)
      ) {
        setIsProfileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [profileMenuRef]);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/about", label: "About" },
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex-shrink-0">
          <Link href="/" className="text-2xl font-bold text-orange-600">
            NEXT-BAZAAR
          </Link>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex gap-x-8 text-gray-600 font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-orange-600 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Icons and Auth */}
        <div className="flex items-center gap-x-4">
          <button className="text-gray-700 hover:text-orange-600">
            <FiHeart size={24} />
          </button>
          <button className="text-gray-700 hover:text-orange-600">
            <FiShoppingCart size={24} />
          </button>

          {/* User Session / Login Button */}
          {session ? (
            <div className="relative ml-2" ref={profileMenuRef}>
              <button
                onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                className="flex items-center gap-2 cursor-pointer"
              >
                <span className="font-medium text-gray-700 hidden sm:block">
                  Hi, {session.user?.name?.split(" ")[0]}
                </span>
                <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold">
                  {session.user?.name?.[0]}
                </div>
              </button>
              {isProfileMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl py-2 z-50">
                  <Link
                    href="/dashboard"
                    onClick={() => setIsProfileMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-orange-50"
                  >
                    <FiGrid /> Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      signOut({ callbackUrl: "/" });
                      setIsProfileMenuOpen(false);
                    }}
                    className="w-full text-left flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-orange-50"
                  >
                    <FiLogOut /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/login"
              className="hidden md:block ml-2 bg-orange-600 text-white px-6 py-2 rounded-md hover:bg-orange-700 transition-colors font-semibold"
            >
              Login
            </Link>
          )}

          {/* Mobile Menu Button */}
          <button
            className="md:hidden ml-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu with Slide Animation */}
      <div
        className={`
        md:hidden bg-white absolute w-full shadow-md z-40 overflow-hidden
        transition-all duration-300 ease-in-out
        ${isMobileMenuOpen ? "max-h-96 border-t border-gray-300" : "max-h-0"}
      `}
      >
        <div className="py-4 px-4 flex flex-col space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMobileMenu}
              className="block text-gray-600 font-medium hover:text-orange-600 p-2 rounded-md hover:bg-orange-50"
            >
              {link.label}
            </Link>
          ))}
          {!session && (
            <Link
              href="/login"
              onClick={closeMobileMenu}
              className="block w-full text-center bg-orange-600 text-white px-6 py-2.5 mt-2 rounded-md hover:bg-orange-700 transition-colors font-semibold"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
