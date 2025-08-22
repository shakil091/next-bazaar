import ProductHighlights from "@/components/ProductHighlights";
import HeroSection from "@/components/HeroSection";

export default function Home() {
  return (
    <div className="min-h-screen pt-4">
      {/* Hero Section */}
      <HeroSection />

      {/* Product Highlights */}
      <ProductHighlights />
    </div>
  );
}
