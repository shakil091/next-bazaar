"use client";

import { Suspense, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";
import { FiMail, FiLock } from "react-icons/fi";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/products";
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Email/Password Login Handler
  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(event.currentTarget);
    const email = formData.get("email");
    const password = formData.get("password");

    const result = await signIn("credentials", {
      redirect: false,
      username: email,
      password,
    });

    setLoading(false);

    if (result?.error) {
      setError("Invalid email or password");
      toast.error("Invalid email or password");
    } else {
      toast.success("Login successful!");
      router.push(callbackUrl);
    }
  }

  // Google Login Handler
  const handleGoogleSignIn = () => {
    signIn("google", { callbackUrl });
  };

  return (
    <div className="flex items-center justify-center p-4">
      <div className="w-full max-w-4xl flex rounded-2xl shadow-2xl overflow-hidden">
        {/* Left Side - Image and Branding */}
        <div
          className="hidden md:block w-1/2 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1576092762791-ddc29a208253?q=80&w=2070&auto=format&fit=crop')",
          }}
        >
          <div className="bg-orange-600 bg-opacity-60 h-full flex flex-col justify-center p-12 text-white">
            <h1 className="text-4xl font-extrabold mb-3">Welcome Back!</h1>
            <p className="text-lg">
              Log in to access your exclusive products and manage your store
              with ease.
            </p>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full md:w-1/2 bg-white p-8 md:p-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Login to Your Account
          </h2>
          <p className="text-gray-500 mb-8">
            Enter your details below to continue.
          </p>

          <form onSubmit={handleSubmit}>
            {error && (
              <p className="bg-red-100 text-red-700 p-3 rounded-lg mb-4 text-center">
                {error}
              </p>
            )}

            <div className="relative mb-6">
              <FiMail
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                name="email"
                type="email"
                placeholder="Email Address"
                required
                className="w-full p-3 pl-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
              />
            </div>

            <div className="relative mb-4">
              <FiLock
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                name="password"
                type="password"
                placeholder="Password"
                required
                className="w-full p-3 pl-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
              />
            </div>

            <div className="text-right mb-6">
              <Link href="#" className="text-sm text-orange-600 hover:underline">
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-600 text-white p-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors disabled:bg-gray-400"
            >
              {loading ? "Logging in..." : "Login"}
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
            Do not have an account?
            <Link
              href="/register"
              className="text-orange-600 hover:underline font-semibold"
            >
              Register Now
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LoginForm />
    </Suspense>
  );
}
