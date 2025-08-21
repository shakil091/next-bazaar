import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between py-16 w-full">
        <div className="flex-1 mb-10 md:mb-0">
          <h1 className="text-5xl font-extrabold text-gray-800 mb-6 leading-tight">
            Welcome to <span className="text-orange-600">Next Bazaar</span>
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Discover the best products at unbeatable prices. Shop smart, shop
            fast!
          </p>
          <div className="flex gap-4">
            <Link
              href="/products"
              className="bg-orange-500 text-white px-6 py-3 rounded-lg font-bold text-lg hover:bg-orange-600 transition"
            >
              Shop Now
            </Link>
            <Link
              href="/login"
              className="border border-orange-500 text-orange-600 px-6 py-3 rounded-lg font-bold text-lg hover:bg-orange-50 transition"
            >
              Login
            </Link>
          </div>
        </div>
        <div className="flex-1 flex justify-center">
          <Image
            src="https://etimg.etb2bimg.com/photo/94147047.cms"
            alt="Shopping"
            width={400}
            height={400}
            className="rounded-2xl shadow-lg object-cover"
            priority
          />
        </div>
      </section>

      {/* Product Highlights */}
      <section className="max-w-6xl mx-auto py-12 w-full">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Product Highlights
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Product 1 */}
          <div className="bg-white rounded-xl shadow p-6 flex flex-col items-center">
            <Image
              src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=300&q=80"
              alt="Product 1"
              width={180}
              height={180}
              className="rounded-lg mb-4 object-cover"
            />
            <h3 className="text-xl font-semibold mb-2">Smart Watch</h3>
            <p className="text-gray-600 mb-3 text-center">
              Stay connected and track your fitness with our latest smart
              watches.
            </p>
            <Link
              href="/products"
              className="text-orange-600 font-bold hover:underline"
            >
              View Products
            </Link>
          </div>
          {/* Product 2 */}
          <div className="bg-white rounded-xl shadow p-6 flex flex-col items-center">
            <Image
              src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=300&q=80"
              alt="Product 2"
              width={180}
              height={180}
              className="rounded-lg mb-4 object-cover"
            />
            <h3 className="text-xl font-semibold mb-2">Headphones</h3>
            <p className="text-gray-600 mb-3 text-center">
              Experience music like never before with our premium headphones.
            </p>
            <Link
              href="/products"
              className="text-orange-600 font-bold hover:underline"
            >
              View Products
            </Link>
          </div>
          {/* Product 3 */}
          <div className="bg-white rounded-xl shadow p-6 flex flex-col items-center">
            <Image
              src="https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=300&q=80"
              alt="Product 3"
              width={180}
              height={180}
              className="rounded-lg mb-4 object-cover"
            />
            <h3 className="text-xl font-semibold mb-2">Fashion Bags</h3>
            <p className="text-gray-600 mb-3 text-center">
              Carry your style with our trendy and durable fashion bags.
            </p>
            <Link
              href="/products"
              className="text-orange-600 font-bold hover:underline"
            >
              View Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
