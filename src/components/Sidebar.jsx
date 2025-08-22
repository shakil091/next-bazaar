import Link from "next/link";
import { FaTachometerAlt, FaBoxOpen, FaUsers, FaSignOutAlt } from "react-icons/fa";

export default function Sidebar() {
  return (
    <nav className="h-screen sticky top-0 flex flex-col bg-white p-6">
      <div className="mb-8">
        <Link href="/" className="text-2xl font-bold text-orange-600">
          NextBazaar
        </Link>
      </div>
      <ul className="flex-1 space-y-4">
        <li>
          <Link
            href="/dashboard"
            className="flex items-center gap-3 text-gray-700 hover:text-orange-600 font-medium transition"
          >
            <FaTachometerAlt />
            Overview
          </Link>
        </li>
        <li>
          <Link
            href="/dashboard/add-product"
            className="flex items-center gap-3 text-gray-700 hover:text-orange-600 font-medium transition"
          >
            <FaBoxOpen />
            Add Product
          </Link>
        </li>
        <li>
          <Link
            href="/dashboard/manage-products"
            className="flex items-center gap-3 text-gray-700 hover:text-orange-600 font-medium transition"
          >
            <FaUsers />
            Manage Products
          </Link>
        </li>
      </ul>
      <div className="mt-8">
        <button className="flex items-center gap-3 text-gray-500 hover:text-red-500 font-medium transition w-full">
          <FaSignOutAlt />
          Logout
        </button>
      </div>
    </nav>
  );
}