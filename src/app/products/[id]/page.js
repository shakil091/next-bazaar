import Image from "next/image";
import Link from "next/link";
import { FaCartPlus, FaHeart } from "react-icons/fa";

// ডেটা আনার জন্য সার্ভার ফাংশন
async function getProductDetails(id) {
  try {
    const res = await fetch(`${process.env.NEXTAUTH_URL}/api/products/${id}`, {
      cache: "no-store",
    });
    if (!res.ok) {
      return null;
    }
    return res.json();
  } catch (error) {
    console.error(error);
    return null;
  }
}

// রেটিং দেখানোর জন্য স্টার কম্পোনেন্ট
const StarRating = ({ rating = 0, count = 0 }) => {
  const fullStars = Math.floor(rating);
  const emptyStars = 5 - fullStars;
  return (
    <div className="flex items-center gap-2">
      <div className="flex">
        {[...Array(fullStars)].map((_, i) => (
          <span key={`full-${i}`} className="text-yellow-400 text-xl">
            ★
          </span>
        ))}
        {[...Array(emptyStars)].map((_, i) => (
          <span key={`empty-${i}`} className="text-gray-300 text-xl">
            ★
          </span>
        ))}
      </div>
      <span className="text-gray-500 text-sm">({count} reviews)</span>
    </div>
  );
};

export default async function ProductDetailsPage({ params }) {
  const product = await getProductDetails(params.id);

  if (!product) {
    return (
      <div className="text-center py-20">
        <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
        <p className="text-gray-600 mb-8">
          Sorry, we couldn't find the product you're looking for.
        </p>
        <Link
          href="/products"
          className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600"
        >
          Back to Products
        </Link>
      </div>
    );
  }

  // Multiple images support (if available)
  const images = product.images?.length
    ? product.images
    : [product.imageUrl || "https://via.placeholder.com/600"];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
          {/* Product Image Gallery */}
          <div className="w-full">
            <div className="rounded-lg overflow-hidden shadow bg-white">
              <Image
                src={images[0]}
                alt={product.name}
                width={600}
                height={600}
                className="object-cover w-full h-[400px] transition-transform duration-300 hover:scale-105"
                priority
              />
            </div>
            {/* Thumbnail images */}
            {images.length > 1 && (
              <div className="flex gap-3 mt-4">
                {images.map((img, idx) => (
                  <div
                    key={idx}
                    className="rounded-md overflow-hidden bg-white"
                  >
                    <Image
                      src={img}
                      alt={`Thumbnail ${idx + 1}`}
                      width={80}
                      height={80}
                      className="object-cover w-full h-full"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div>
            <span className="inline-block bg-orange-100 text-orange-600 font-bold px-3 py-1 rounded-full mb-2 text-xs tracking-widest uppercase shadow-sm">
              {product.brand}
            </span>
            <h1 className="text-4xl font-extrabold text-gray-800 mt-2 mb-4 leading-tight">
              {product.name}
            </h1>

            {product.ratings && (
              <StarRating
                rating={product.ratings.average}
                count={product.ratings.count}
              />
            )}

            <p className="text-gray-600 my-6 text-lg leading-relaxed">
              {product.description}
            </p>

            <div className="flex items-center gap-4 mb-6">
              <span className="text-4xl font-bold text-orange-600 drop-shadow-sm">
                ${product.price.toFixed(2)}
              </span>
              {product.stock > 0 ? (
                <span className="bg-green-100 text-green-700 text-sm font-semibold px-4 py-1 rounded-full shadow">
                  In Stock ({product.stock} left)
                </span>
              ) : (
                <span className="bg-red-100 text-red-700 text-sm font-semibold px-4 py-1 rounded-full shadow">
                  Out of Stock
                </span>
              )}
            </div>

            <div className="flex gap-4 mb-8">
              <button className="flex-1 flex items-center justify-center gap-2 bg-orange-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-orange-700 transition-colors shadow-lg hover:scale-105 active:scale-95">
                <FaCartPlus className="text-lg" />
                Add to Cart
              </button>
              <button className="flex items-center gap-2 bg-gray-100 text-gray-800 font-bold py-3 px-6 rounded-lg hover:bg-gray-200 transition-colors shadow">
                <FaHeart className="text-lg text-orange-500" />
                Wishlist
              </button>
            </div>
          </div>
        </div>

        {/* Full Details Section */}
        <div className="mt-16 border-t border-gray-200 pt-10">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">
            Product Details
          </h2>
          <p className="text-gray-700 leading-relaxed whitespace-pre-line text-lg">
            {product.details}
          </p>
          {/* Specifications */}
          {product.specifications && (
            <div className="mt-10 border-t border-gray-200 pt-6">
              <h3 className="text-xl font-bold mb-4 text-gray-800">
                Specifications
              </h3>
              <ul className="space-y-2">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <li
                    key={key}
                    className="flex justify-between border-b border-gray-200 pb-2 text-gray-700"
                  >
                    <span className="font-semibold">{key}</span>
                    <span>{value}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
