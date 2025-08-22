
import ProductsTable from "@/components/ProductsTable";
import Link from "next/link";
import { FiPlus } from "react-icons/fi";


async function getProducts() {
  try {
    const res = await fetch(`${process.env.NEXTAUTH_URL}/api/products`, {
      cache: "no-store",
    });
    if (!res.ok) {
      throw new Error("Failed to fetch products");
    }
    return res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
}

export default async function ManageProductsPage() {
  const products = await getProducts();

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Manage Products</h1>
          <p className="text-gray-500 mt-1">
            You have {products.length} products in your store.
          </p>
        </div>
        <Link
          href="/dashboard/add-product"
          className="flex items-center gap-2 bg-orange-500 text-white py-3 px-5 rounded-lg font-bold hover:bg-orange-600 transition-colors"
        >
          <FiPlus />
          Add New Product
        </Link>
      </div>

      {products.length > 0 ? (
        <ProductsTable products={products} />
      ) : (
        <div className="text-center py-20 bg-white rounded-xl shadow-md">
          <h2 className="text-2xl font-bold text-gray-700">
            No Products Found
          </h2>
          <p className="text-gray-500 mt-2">
            Click <span className="text-orange-600">Add New Product</span> to get started.
          </p>
        </div>
      )}
    </div>
  );
}
