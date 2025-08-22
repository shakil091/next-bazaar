import Link from "next/link";
import { FaTachometerAlt, FaBoxOpen, FaUsers, FaSignOutAlt, FaHome } from "react-icons/fa";

export default function Sidebar() {
  return (
    <nav className="h-full flex flex-col bg-white p-6">
      <div className="mb-8">
        <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-orange-600">
          <FaHome className="text-orange-500" />
          NextBazaar
        </Link>
      </div>
      <ul className="flex-1 space-y-4">
        <li>
          <Link href="/dashboard" className="flex items-center gap-3 text-gray-700 hover:text-orange-600 font-medium transition">
            <FaTachometerAlt />
            Dashboard Home
          </Link>
        </li>
        <li>
          <Link href="/dashboard/products" className="flex items-center gap-3 text-gray-700 hover:text-orange-600 font-medium transition">
            <FaBoxOpen />
            Manage Products
          </Link>
        </li>
        <li>
          <Link href="/dashboard/users" className="flex items-center gap-3 text-gray-700 hover:text-orange-600 font-medium transition">
            <FaUsers />
            Manage Users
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