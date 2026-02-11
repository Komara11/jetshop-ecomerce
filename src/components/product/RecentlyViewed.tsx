"use client";

import { useRecentlyViewedStore } from "@/lib/recently-viewed-store";
import { ProductCard } from "../product/ProductCard";
import { useEffect, useState } from "react";

export function RecentlyViewed() {
    const { items } = useRecentlyViewedStore();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted || items.length === 0) return null;

    return (
        <div className="mt-20 border-t dark:border-neutral-800 pt-10">
            <h2 className="text-2xl font-bold mb-8">Recently Viewed</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
                {items.slice(0, 4).map((p) => (
                    <ProductCard key={p.id} product={p} />
                ))}
            </div>
        </div>
    );
}
