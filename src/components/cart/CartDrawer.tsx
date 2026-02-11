"use client";

import { useCartStore } from "@/lib/store";
import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { CouponInput } from "./CouponInput";

export function CartDrawer() {
    const { items, isCartOpen, toggleCart, updateQuantity, removeItem, getCartTotal } = useCartStore();

    // Prevent body scroll when cart is open
    useEffect(() => {
        if (isCartOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isCartOpen]);

    if (typeof window === "undefined") return null;

    return createPortal(
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={toggleCart}
                        className="fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed inset-y-0 right-0 z-[60] w-full md:w-[400px] bg-white dark:bg-neutral-900 shadow-xl border-l dark:border-neutral-800 flex flex-col"
                    >
                        <div className="p-4 flex items-center justify-between border-b dark:border-neutral-800">
                            <h2 className="text-lg font-bold">Shopping Cart ({items.reduce((a, b) => a + b.quantity, 0)})</h2>
                            <button onClick={toggleCart} className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-full transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-6">
                            {items.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                                    <div className="w-16 h-16 bg-neutral-100 dark:bg-neutral-800 rounded-full flex items-center justify-center">
                                        <ShoppingBag className="w-8 h-8 text-neutral-400" />
                                    </div>
                                    <div>
                                        <p className="text-lg font-medium">Your cart is empty</p>
                                        <p className="text-sm text-neutral-500">Looks like you haven't added anything yet.</p>
                                    </div>
                                    <button onClick={toggleCart} className="text-black dark:text-white font-medium underline underline-offset-4">
                                        Start Shopping
                                    </button>
                                </div>
                            ) : (
                                items.map((item) => (
                                    <div key={item.product.id} className="flex gap-4">
                                        <div className="relative w-20 h-20 bg-neutral-100 dark:bg-neutral-800 rounded-md overflow-hidden flex-shrink-0">
                                            <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1 flex flex-col justify-between">
                                            <div>
                                                <h3 className="font-medium text-sm line-clamp-1">{item.product.name}</h3>
                                                <p className="text-xs text-neutral-500">{item.product.category}</p>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <div className="flex items-center border dark:border-neutral-700 rounded-md h-7">
                                                    <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="w-7 h-full flex items-center justify-center hover:bg-neutral-100 dark:hover:bg-neutral-800">
                                                        <Minus className="w-3 h-3" />
                                                    </button>
                                                    <span className="w-8 text-center text-xs font-medium">{item.quantity}</span>
                                                    <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="w-7 h-full flex items-center justify-center hover:bg-neutral-100 dark:hover:bg-neutral-800">
                                                        <Plus className="w-3 h-3" />
                                                    </button>
                                                </div>
                                                <div className="flex flex-col items-end">
                                                    <span className="font-medium text-sm">${(item.product.price * item.quantity).toFixed(2)}</span>
                                                    <button onClick={() => removeItem(item.product.id)} className="text-xs text-red-500 hover:text-red-600 mt-1">
                                                        Remove
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {items.length > 0 && (
                            <div className="p-4 border-t dark:border-neutral-800 space-y-4 bg-neutral-50 dark:bg-neutral-900">
                                <CouponInput />
                                <div className="flex justify-between text-lg font-bold">
                                    <span>Total</span>
                                    <span>${getCartTotal().toFixed(2)}</span>
                                </div>
                                <p className="text-xs text-neutral-500 text-center">Shipping and taxes calculated at checkout.</p>
                                <div className="grid gap-2">
                                    <Link
                                        href="/checkout"
                                        onClick={toggleCart}
                                        className="w-full bg-black dark:bg-white text-white dark:text-black py-3 rounded-md font-bold hover:opacity-90 transition-opacity text-center flex items-center justify-center gap-2"
                                    >
                                        Checkout
                                    </Link>
                                    <Link
                                        href="/cart"
                                        onClick={toggleCart}
                                        className="w-full border border-black dark:border-white py-3 rounded-md font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors text-center"
                                    >
                                        View Cart
                                    </Link>
                                </div>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>,
        document.body
    );
}
