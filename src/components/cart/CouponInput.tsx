"use client";

import { useCartStore } from "@/lib/store";
import { useState } from "react";
import { toast } from "sonner";
import { Tag, X } from "lucide-react";

export function CouponInput() {
    const { applyCoupon, removeCoupon, coupon, discount } = useCartStore();
    const [code, setCode] = useState("");

    const handleApply = () => {
        if (!code) return;
        const success = applyCoupon(code);
        if (success) {
            toast.success("Coupon applied successfully!");
            setCode("");
        } else {
            toast.error("Invalid coupon code");
        }
    };

    return (
        <div className="space-y-2">
            {coupon ? (
                <div className="flex items-center justify-between bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 p-3 rounded-md">
                    <div className="flex items-center gap-2 text-green-700 dark:text-green-400">
                        <Tag className="w-4 h-4" />
                        <span className="font-medium text-sm">{coupon} applied (-{discount}%)</span>
                    </div>
                    <button onClick={removeCoupon} className="text-green-700 dark:text-green-400 hover:text-green-900 dark:hover:text-green-200">
                        <X className="w-4 h-4" />
                    </button>
                </div>
            ) : (
                <div className="flex gap-2">
                    <input
                        type="text"
                        placeholder="Coupon code (SAVE20)"
                        className="flex-1 px-3 py-2 border dark:border-neutral-700 rounded-md text-sm bg-white dark:bg-neutral-800 focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white"
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleApply()}
                    />
                    <button
                        onClick={handleApply}
                        className="bg-black dark:bg-white text-white dark:text-black px-4 py-2 rounded-md text-sm font-medium hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors"
                    >
                        Apply
                    </button>
                </div>
            )}
        </div>
    );
}
