"use client";

import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaEnvelope,
} from "react-icons/fa";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/dashboard")) return null;

  return (
    <footer className="bg-gray-900 text-gray-200 pt-10 pb-4 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand & Social */}
        <div>
          <h2 className="text-2xl font-bold text-orange-500 mb-2">
            NextBazaar
          </h2>
          <p className="mb-4 text-gray-400">
            Your trusted online marketplace for quality products and fast
            delivery.
          </p>
          <div className="flex gap-4 mt-2">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-400 transition"
              aria-label="Facebook"
            >
              <FaFacebookF size={20} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-400 transition"
              aria-label="Instagram"
            >
              <FaInstagram size={20} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-400 transition"
              aria-label="Twitter"
            >
              <FaTwitter size={20} />
            </a>
            <a
              href="mailto:support@nextbazaar.com"
              className="hover:text-orange-400 transition"
              aria-label="Email"
            >
              <FaEnvelope size={20} />
            </a>
          </div>
        </div>
        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-orange-400">
            Quick Links
          </h3>
          <ul className="space-y-2">
            <li>
              <Link href="/" className="hover:text-orange-300 transition">
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/products"
                className="hover:text-orange-300 transition"
              >
                Products
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-orange-300 transition">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/login" className="hover:text-orange-300 transition">
                Login
              </Link>
            </li>
          </ul>
        </div>
        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-orange-400">
            Contact
          </h3>
          <p className="mb-2">
            Email:{" "}
            <a
              href="mailto:support@nextbazaar.com"
              className="hover:text-orange-300 transition"
            >
              support@nextbazaar.com
            </a>
          </p>
          <p className="mb-2">
            Phone: <span className="text-gray-300">+880 1234-567890</span>
          </p>
          <p>Dhaka, Bangladesh</p>
        </div>
      </div>
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} NextBazaar. All rights reserved.
      </div>
    </footer>
  );
}
