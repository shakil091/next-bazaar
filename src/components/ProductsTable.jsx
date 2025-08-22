"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FiEdit, FiTrash2 } from "react-icons/fi";

export default function ProductsTable({ products }) {
  const router = useRouter();

  const handleDelete = async (productId, productName) => {
    if (window.confirm(`Are you sure you want to delete "${productName}"?`)) {
      const deleteToast = toast.loading("Deleting product...");
      try {
        const response = await fetch(`/api/products/${productId}`, {
          method: "DELETE",
        });

        if (response.ok) {
          toast.success("Product deleted successfully!", { id: deleteToast });
          router.refresh();
        } else {
          const errorData = await response.json();
          throw new Error(errorData.message || "Failed to delete product.");
        }
      } catch (error) {
        toast.error(error.message, { id: deleteToast });
      }
    }
  };

return (
    <div className="bg-white shadow-lg rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-500">
                <thead className="text-xs text-gray-700 uppercase bg-gray-100">
                    <tr>
                        <th scope="col" className="px-6 py-3">
                            Image
                        </th>
                        <th scope="col" className="px-6 py-3">
                            Product Name
                        </th>
                        <th scope="col" className="px-6 py-3">
                            Brand
                        </th>
                        <th scope="col" className="px-6 py-3">
                            Stock
                        </th>
                        <th scope="col" className="px-6 py-3">
                            Price
                        </th>
                        <th scope="col" className="px-6 py-3 text-center">
                            Actions
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((product, idx) => (
                        <tr
                            key={product._id}
                            className={`bg-white ${idx !== products.length - 1 ? "border-b border-gray-300" : ""} hover:bg-gray-50`}
                        >
                            <td className="px-6 py-4">
                                <Image
                                    src={product.imageUrl}
                                    alt={product.name}
                                    width={50}
                                    height={50}
                                    className="rounded-md object-cover"
                                />
                            </td>
                            <th
                                scope="row"
                                className="px-6 py-4 font-bold text-gray-900 whitespace-nowrap"
                            >
                                {product.name}
                            </th>
                            <td className="px-6 py-4">{product.brand}</td>
                            <td className="px-6 py-4">
                                {product.stock > 0 ? (
                                    <span className="text-green-600 font-semibold">
                                        {product.stock}
                                    </span>
                                ) : (
                                    <span className="text-red-500 font-semibold">
                                        Out of Stock
                                    </span>
                                )}
                            </td>
                            <td className="px-6 py-4 font-semibold">
                                ${product.price.toFixed(2)}
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex items-center justify-center gap-4">
                                    <Link
                                        href={`/dashboard/products/edit/${product._id}`}
                                        className="font-medium text-blue-600 hover:text-blue-800 p-2 hover:bg-blue-50 rounded-full"
                                    >
                                        <FiEdit size={18} />
                                    </Link>
                                    <button
                                        onClick={() => handleDelete(product._id, product.name)}
                                        className="font-medium text-red-600 hover:text-red-800 p-2 hover:bg-red-50 rounded-full"
                                    >
                                        <FiTrash2 size={18} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);
}
