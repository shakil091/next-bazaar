// src/components/HeroSection.jsx

"use client"; // <-- এই লাইনটি যোগ করা খুবই জরুরি

import { useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const HeroSection = () => {
  const { data: session } = useSession();

  return (
    <section className="bg-orange-50 w-full rounded-lg">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between py-16 px-4">
        {/* Left Side: Text Content */}
        <div className="flex-1 text-center md:text-left mb-10 md:mb-0">
          <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-800 mb-6 leading-tight">
            Welcome to <span className="text-orange-600">Next Bazaar</span>
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-lg mx-auto md:mx-0">
            Discover the best products at unbeatable prices. Shop smart, shop
            fast!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link
              href="/products"
              className="bg-orange-500 text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-orange-600 transition duration-300 shadow-md"
            >
              Shop Now
            </Link>
            {!session && (
              <Link
                href="/login"
                className="border-2 border-orange-500 text-orange-600 px-8 py-3 rounded-lg font-bold text-lg hover:bg-orange-100 hover:text-orange-700 transition duration-300"
              >
                Login
              </Link>
            )}
          </div>
        </div>

        {/* Right Side: Image */}
        <div className="flex-1 flex justify-center lg:justify-end">
          <Image
            src="https://i.ibb.co.com/hxFJQqrj/6cb1369c-ed50-411b-adc5-64a07882a433-removebg-preview.png"
            alt="E-commerce shopping illustration"
            width={450}
            height={450}
            priority // Helps to load the image faster as it's a critical element
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
