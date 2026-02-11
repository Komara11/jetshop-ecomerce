"use client";

import { useRecentlyViewedStore } from "@/lib/recently-viewed-store";
import { Product } from "@/lib/data";
import { useEffect } from "react";

export function ViewTracker({ product }: { product: Product }) {
    const { addProduct } = useRecentlyViewedStore();

    useEffect(() => {
        addProduct(product);
    }, [product, addProduct]);

    return null;
}
