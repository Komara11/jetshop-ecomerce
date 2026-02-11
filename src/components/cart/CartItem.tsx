"use client";

import { Product } from "@/lib/data";
import { Minus, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface CartItemProps {
    item: Product;
    quantity: number;
}

export function CartItem({ item, quantity: initialQuantity }: CartItemProps) {
    const [quantity, setQuantity] = useState(initialQuantity);

    const decreaseQty = () => {
        if (quantity > 1) setQuantity(quantity - 1);
    };

    const increaseQty = () => {
        setQuantity(quantity + 1);
    };

    return (
        <div className="flex gap-4 py-6 border-b last:border-0 border-neutral-100">
            <div className="relative w-24 h-24 bg-neutral-100 rounded-md overflow-hidden flex-shrink-0">
                <img
                    src={item.images[0]}
                    alt={item.name}
                    className="w-full h-full object-cover"
                />
            </div>

            <div className="flex-1 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="font-medium text-neutral-900">
                            <Link href={`/product/${item.id}`} className="hover:underline">
                                {item.name}
                            </Link>
                        </h3>
                        <p className="text-sm text-neutral-500 mt-1">{item.category}</p>
                    </div>
                    <span className="font-semibold">${(item.price * quantity).toFixed(2)}</span>
                </div>

                <div className="flex justify-between items-center mt-4">
                    <div className="flex items-center border rounded-md h-8">
                        <button
                            onClick={decreaseQty}
                            className="w-8 h-full flex items-center justify-center hover:bg-neutral-100 transition-colors"
                        >
                            <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-10 text-center text-sm font-medium">{quantity}</span>
                        <button
                            onClick={increaseQty}
                            className="w-8 h-full flex items-center justify-center hover:bg-neutral-100 transition-colors"
                        >
                            <Plus className="w-3 h-3" />
                        </button>
                    </div>
                    <button
                        onClick={() => toast.success("Item removed from cart")}
                        className="text-xs text-red-500 hover:text-red-600 flex items-center gap-1 transition-colors"
                    >
                        <Trash2 className="w-3 h-3" /> Remove
                    </button>
                </div>
            </div>
        </div>
    );
}
