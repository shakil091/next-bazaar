import Link from "next/link";
import Image from "next/image";

async function getProducts() {
  try {
    const res = await fetch(`${process.env.NEXTAUTH_URL}/api/products`, {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch products: ${res.statusText}`);
    }
    return res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
}

const StarRating = ({ rating, count }) => {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  return (
    <div className="flex items-center">
      {[...Array(fullStars)].map((_, i) => (
        <span key={`full-${i}`} className="text-yellow-400">
          ★
        </span>
      ))}
      {halfStar && <span className="text-yellow-400">★</span>}
      {[...Array(emptyStars)].map((_, i) => (
        <span key={`empty-${i}`} className="text-gray-300">
          ★
        </span>
      ))}
      <span className="text-xs text-gray-500 ml-2">({count} reviews)</span>
    </div>
  );
};

export default async function ProductsPage() {
  const products = await getProducts();

return (
    <div className="min-h-screen">
        <div className="max-w-7xl mx-auto py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-2">
                    Our Exclusive Collection
                </h1>
                <p className="text-lg text-gray-600">
                    Discover the latest in tech and innovation.
                </p>
            </div>

            {products.length === 0 ? (
                <div className="text-center py-20">
                    <p className="text-xl text-gray-500">
                        No products found. Please check back later!
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {products.map((product) => (
                        <div
                            key={product._id}
                            className="bg-white rounded-lg shadow-lg overflow-hidden group transform hover:-translate-y-2 transition-transform duration-300"
                        >
                            <Link href={`/products/${product._id}`} className="block">
                                <div>
                                    <div className="relative h-60 w-full">
                                        {/* Use Next.js Image for optimization */}
                                        <Image
                                            src={product.imageUrl}
                                            alt={product.name}
                                            fill
                                            className="object-cover"
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                            priority={false}
                                        />
                                    </div>
                                    <div className="p-5">
                                        <h2
                                            className="text-lg font-bold text-gray-800 truncate"
                                            title={product.name}
                                        >
                                            {product.name}
                                        </h2>
                                        <p className="text-gray-600 text-sm mt-2 h-10 overflow-hidden">
                                            {product.description}
                                        </p>
                                        <div className="mt-4 flex items-center justify-between">
                                            <p className="text-xl font-extrabold text-orange-500">
                                                ${product.price?.toFixed(2)}
                                            </p>
                                            {product.ratings && (
                                                <StarRating
                                                    rating={product.ratings.average}
                                                    count={product.ratings.count}
                                                />
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </Link>
                            <div className="px-5 pb-5">
                                <Link
                                    href={`/products/${product._id}`}
                                    className="block text-center w-full bg-orange-600 text-white py-2 rounded-lg hover:bg-orange-700 transition-colors font-semibold"
                                >
                                    View Details
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    </div>
);
}
