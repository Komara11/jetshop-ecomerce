"use client";

import { Product } from "@/lib/data";
import { useState, useEffect } from "react";
import { Star, Minus, Plus, ShoppingBag, Heart } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/lib/store";
import { useWishlistStore } from "@/lib/wishlist-store";

export function ProductInfo({ product }: { product: Product }) {
    const [quantity, setQuantity] = useState(1);
    const { addItem: addToCart } = useCartStore();
    const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlistStore();
    const [inWishlist, setInWishlist] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        setInWishlist(isInWishlist(product.id));
    }, [isInWishlist, product.id]);

    const decreaseQty = () => {
        if (quantity > 1) setQuantity(quantity - 1);
    };

    const increaseQty = () => {
        setQuantity(quantity + 1);
    };

    const handleAddToCart = () => {
        for (let i = 0; i < quantity; i++) {
            addToCart(product);
        }
        toast.success(`Added ${quantity} ${product.name} to cart`);
    };

    const toggleWishlist = () => {
        if (inWishlist) {
            removeFromWishlist(product.id);
            setInWishlist(false);
            toast.success("Removed from wishlist");
        } else {
            addToWishlist(product);
            setInWishlist(true);
            toast.success("Added to wishlist");
        }
    };

    if (!mounted) return null; // Hydration fix

    return (
        <div className="flex flex-col h-full">
            <div className="mb-2">
                <span className="text-sm text-neutral-500 dark:text-neutral-400">{product.category}</span>
                <h1 className="text-3xl md:text-4xl font-bold mt-1 mb-2">{product.name}</h1>

                <div className="flex items-center gap-3 mb-6">
                    <div className="flex text-yellow-500">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`w-4 h-4 ${i < Math.round(product.rating) ? "fill-current" : "text-gray-300 dark:text-neutral-600"}`} />
                        ))}
                    </div>
                    <span className="text-sm text-neutral-500 dark:text-neutral-400 underline underline-offset-2">{product.reviewsCount} reviews</span>
                </div>
            </div>

            <div className="text-2xl font-semibold mb-6">${product.price.toFixed(2)}</div>

            <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed mb-8">
                {product.description}
            </p>

            <div className="mt-auto space-y-6">
                <div className="flex items-center gap-4">
                    <span className="font-medium">Quantity</span>
                    <div className="flex items-center border dark:border-neutral-700 rounded-md">
                        <button onClick={decreaseQty} className="p-3 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">
                            <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-12 text-center font-medium">{quantity}</span>
                        <button onClick={increaseQty} className="p-3 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">
                            <Plus className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                <div className="flex gap-4">
                    <button
                        onClick={handleAddToCart}
                        className="flex-1 bg-black dark:bg-white text-white dark:text-black py-4 rounded-md font-medium hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2"
                    >
                        <ShoppingBag className="w-5 h-5" /> Add to Cart
                    </button>
                    <button
                        onClick={toggleWishlist}
                        className={cn(
                            "p-4 border dark:border-neutral-700 rounded-md hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors",
                            inWishlist && "text-red-500 border-red-200 bg-red-50 dark:bg-neutral-800 dark:text-red-500"
                        )}
                    >
                        <Heart className={cn("w-5 h-5", inWishlist && "fill-current")} />
                    </button>
                </div>

                <div className="text-xs text-neutral-500 dark:text-neutral-400 space-y-1 pt-4 border-t dark:border-neutral-800">
                    <p>Free shipping on orders over $100</p>
                    <p>30-day return policy</p>
                </div>
            </div>
        </div>
    );
}
