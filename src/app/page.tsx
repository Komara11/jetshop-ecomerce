import { Hero } from "@/components/layout/Hero";
import { FeaturedProducts } from "@/components/product/FeaturedProducts";
import { products } from "@/lib/data";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <FeaturedProducts products={products} />

      {/* Categories Section - Inline for now or separate component later */}
      <section className="py-20 bg-neutral-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative h-96 group overflow-hidden cursor-pointer">
              <img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=800"
                alt="Clothing"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
              <div className="absolute bottom-8 left-8 text-white">
                <h3 className="text-2xl font-bold mb-2">Clothing Collection</h3>
                <span className="text-sm font-medium underline underline-offset-4">Shop Now</span>
              </div>
            </div>
            <div className="relative h-96 group overflow-hidden cursor-pointer">
              <img
                src="https://images.unsplash.com/photo-1491933382434-500287f9b54b?auto=format&fit=crop&q=80&w=800"
                alt="Accessories"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
              <div className="absolute bottom-8 left-8 text-white">
                <h3 className="text-2xl font-bold mb-2">Premium Accessories</h3>
                <span className="text-sm font-medium underline underline-offset-4">Shop Now</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
