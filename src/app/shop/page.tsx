"use client";

import { ProductFilters } from "@/components/product/ProductFilters";
import { ProductCard } from "@/components/product/ProductCard";
import { products } from "@/lib/data";
import { useState } from "react";
import { LayoutGrid, List, SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ShopPage() {
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar Filters (Desktop) */}
                <aside className="hidden md:block w-64 flex-shrink-0">
                    <ProductFilters />
                </aside>

                {/* Mobile Filters Toggle */}
                <div className="md:hidden mb-4">
                    <button
                        onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
                        className="flex items-center gap-2 px-4 py-2 border rounded-md text-sm font-medium w-full justify-center"
                    >
                        <SlidersHorizontal className="w-4 h-4" /> Filters
                    </button>
                    {isMobileFiltersOpen && (
                        <div className="mt-4 p-4 border rounded-md bg-neutral-50">
                            <ProductFilters />
                        </div>
                    )}
                </div>

                {/* Main Content */}
                <div className="flex-1">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
                        <h1 className="text-2xl font-bold">All Products</h1>

                        <div className="flex items-center gap-4">
                            <span className="text-sm text-neutral-500">Showing {products.length} results</span>

                            <div className="flex items-center border rounded-md p-1">
                                <button
                                    onClick={() => setViewMode('grid')}
                                    className={cn("p-2 rounded-sm transition-colors", viewMode === 'grid' ? "bg-neutral-100 text-black" : "text-neutral-400")}
                                >
                                    <LayoutGrid className="w-4 h-4" />
                                </button>
                                <button
                                    onClick={() => setViewMode('list')}
                                    className={cn("p-2 rounded-sm transition-colors", viewMode === 'list' ? "bg-neutral-100 text-black" : "text-neutral-400")}
                                >
                                    <List className="w-4 h-4" />
                                </button>
                            </div>

                            <select className="border-none text-sm font-medium focus:ring-0 cursor-pointer bg-transparent">
                                <option>Newest</option>
                                <option>Price: Low to High</option>
                                <option>Price: High to Low</option>
                                <option>Best Selling</option>
                            </select>
                        </div>
                    </div>

                    {/* Product Grid */}
                    <div className={cn(
                        "grid gap-x-6 gap-y-10",
                        viewMode === 'grid' ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"
                    )}>
                        {products.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                className={viewMode === 'list' ? "flex gap-4 items-center" : ""}
                            />
                        ))}
                    </div>

                    {/* Pagination */}
                    <div className="mt-12 flex justify-center gap-2">
                        {[1, 2, 3].map((page) => (
                            <button
                                key={page}
                                className={cn(
                                    "w-10 h-10 flex items-center justify-center rounded-md text-sm font-medium transition-colors",
                                    page === 1 ? "bg-black text-white" : "hover:bg-neutral-100"
                                )}
                            >
                                {page}
                            </button>
                        ))}
                        <button className="w-10 h-10 flex items-center justify-center rounded-md text-sm font-medium hover:bg-neutral-100">
                            &rarr;
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
