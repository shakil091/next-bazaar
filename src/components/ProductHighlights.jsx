import Link from "next/link";
import Image from "next/image";

async function getHighlightedProducts() {
  try {
    const res = await fetch(`${process.env.NEXTAUTH_URL}/api/products`, {
      cache: "no-store",
    });
    if (!res.ok) {
      throw new Error("Failed to fetch products");
    }
    const allProducts = await res.json();
    return allProducts.slice(0, 3);
  } catch (error) {
    console.error("Error fetching products for highlights:", error);
    return [];
  }
}

export default async function ProductHighlights() {
  const products = await getHighlightedProducts();

  return (
    <section className="py-12 w-full">
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
        Product Highlights
      </h2>

      {products.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product._id}
              className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center transform hover:-translate-y-2 transition-transform duration-300"
            >
              <Link href={`/products/${product._id}`}>
                <div className="relative mx-auto w-56 h-48">
                  <Image
                    src={product.imageUrl || "https://via.placeholder.com/180"}
                    alt={product.name}
                    layout="fill"
                    objectFit="cover"
                    className="rounded-lg mb-4"
                  />
                </div>
                <h3 className="text-xl font-semibold mt-4 mb-2 text-center h-14">
                  {product.name}
                </h3>
                <p className="text-gray-600 mb-4 text-center text-sm h-20 overflow-hidden">
                  {product.description}
                </p>
              </Link>
              <Link
                href={`/products/${product._id}`}
                className="text-orange-600 font-bold hover:underline mt-auto"
              >
                View Details
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">
          Could not load product highlights.
        </p>
      )}
    </section>
  );
}
