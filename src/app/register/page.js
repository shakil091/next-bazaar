"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";
import { FiUser, FiMail, FiLock } from "react-icons/fi";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Form submit handler
  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const password = formData.get("password");

    const response = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    setLoading(false);

    if (response.ok) {
      toast.success("Registration successful! Please login.");
      router.push("/login");
    } else {
      const data = await response.json();
      const errorMessage = data.message || "Registration failed.";
      setError(errorMessage);
      toast.error(errorMessage);
    }
  }

  // Google sign-in handler
  const handleGoogleSignIn = () => {
    signIn("google", { callbackUrl: "/products" });
  };

  return (
    <div className="flex items-center justify-center p-4">
      <div className="w-full max-w-4xl flex rounded-2xl shadow-2xl overflow-hidden">
        {/* Left Side - Image and Branding */}
        <div
          className="hidden md:block w-1/2 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1515955656352-a1df6fef1a8b?q=80&w=2070&auto=format&fit=crop')",
          }}
        >
          <div className="bg-orange-600 bg-opacity-60 h-full flex flex-col justify-center p-12 text-white">
            <h1 className="text-4xl font-extrabold mb-3">
              Join Our Community!
            </h1>
            <p className="text-lg">
              Sign up to discover amazing products and exclusive offers.
            </p>
          </div>
        </div>

        {/* Right Side - Registration Form */}
        <div className="w-full md:w-1/2 bg-white p-8 md:p-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Create New Account
          </h2>
          <p className="text-gray-500 mb-8">
            Fill in the details below to register.
          </p>

          <form onSubmit={handleSubmit}>
            {error && (
              <p className="bg-red-100 text-red-700 p-3 rounded-lg mb-4 text-center">
                {error}
              </p>
            )}

            <div className="relative mb-4">
              <FiUser
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                name="name"
                type="text"
                placeholder="Full Name"
                required
                className="w-full p-3 pl-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div className="relative mb-4">
              <FiMail
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                name="email"
                type="email"
                placeholder="Email Address"
                required
                className="w-full p-3 pl-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div className="relative mb-6">
              <FiLock
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                name="password"
                type="password"
                placeholder="Password"
                required
                className="w-full p-3 pl-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-600 text-white p-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors disabled:bg-gray-400"
            >
              {loading ? "Creating account..." : "Register"}
            </button>
          </form>

          <div className="flex items-center my-6">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="flex-shrink mx-4 text-gray-400">OR</span>
            <div className="flex-grow border-t border-gray-300"></div>
          </div>

          <button
            onClick={handleGoogleSignIn}
            type="button"
            className="w-full flex items-center justify-center gap-3 bg-white border border-gray-300 text-gray-700 p-3 rounded-lg hover:bg-gray-50 font-medium"
          >
            <FcGoogle size={24} />
            <span>Continue with Google</span>
          </button>

          <p className="text-center text-gray-500 mt-8">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-orange-600 hover:underline font-semibold"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
