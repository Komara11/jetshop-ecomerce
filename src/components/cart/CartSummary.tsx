"use client";

import Link from "next/link";

export function CartSummary({ subtotal }: { subtotal: number }) {
    const shipping = 15.00;
    const total = subtotal + shipping;

    return (
        <div className="bg-neutral-50 p-6 rounded-lg sticky top-24">
            <h2 className="text-lg font-bold mb-6">Order Summary</h2>

            <div className="space-y-4 text-sm">
                <div className="flex justify-between">
                    <span className="text-neutral-600">Subtotal</span>
                    <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-neutral-600">Shipping</span>
                    <span className="font-medium">${shipping.toFixed(2)}</span>
                </div>
                <div className="pt-4 border-t border-neutral-200 flex justify-between text-base font-bold">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                </div>
            </div>

            <Link
                href="/checkout"
                className="w-full bg-black text-white py-3 rounded-md font-medium mt-8 hover:bg-neutral-800 transition-colors flex items-center justify-center"
            >
                Proceed to Checkout
            </Link>

            <p className="text-xs text-center text-neutral-500 mt-4">
                Taxes calculated at checkout
            </p>
        </div>
    );
}
