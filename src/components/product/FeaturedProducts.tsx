import Link from 'next/link';
import { Product } from '@/lib/data';
import { ProductCard } from '@/components/product/ProductCard';
import { ArrowRight } from 'lucide-react';

interface FeaturedProductsProps {
    products: Product[];
}

export function FeaturedProducts({ products }: FeaturedProductsProps) {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-end mb-10">
                    <div>
                        <span className="text-sm font-bold tracking-wider text-neutral-500 uppercase">Selected Items</span>
                        <h2 className="text-3xl md:text-4xl font-bold mt-2">Featured Products</h2>
                    </div>
                    <Link href="/shop" className="hidden md:flex items-center gap-2 text-sm font-medium hover:text-neutral-600 transition-colors">
                        View All <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
                    {products.slice(0, 4).map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                <div className="mt-12 flex justify-center md:hidden">
                    <Link href="/shop" className="px-6 py-3 border border-black text-sm font-medium hover:bg-black hover:text-white transition-colors">
                        View All Products
                    </Link>
                </div>
            </div>
        </section>
    );
}
