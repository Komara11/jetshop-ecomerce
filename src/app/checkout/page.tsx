"use client";

import { products } from "@/lib/data";
import Link from "next/link";
import { ArrowLeft, CreditCard } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
    const router = useRouter();
    const cartItems = [
        { product: products[0], quantity: 1 },
        { product: products[2], quantity: 2 },
    ];

    const subtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
    const shipping = 15.00;
    const total = subtotal + shipping;

    const handlePayment = () => {
        toast.success("Order placed successfully!");
        setTimeout(() => {
            router.push("/account");
        }, 2000);
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <Link href="/cart" className="inline-flex items-center gap-2 text-sm text-neutral-500 hover:text-black mb-8 transition-colors">
                <ArrowLeft className="w-4 h-4" /> Back to Cart
            </Link>

            <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
                {/* Checkout Form */}
                <div className="flex-1">
                    <h1 className="text-2xl font-bold mb-8">Checkout</h1>

                    <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                        {/* Contact Info */}
                        <section>
                            <h2 className="text-lg font-semibold mb-4">Contact Information</h2>
                            <div className="space-y-4">
                                <input type="email" placeholder="Email address" className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-1 focus:ring-black" required />
                                <div className="flex items-center gap-2">
                                    <input type="checkbox" id="news" className="rounded border-gray-300 text-black focus:ring-black" />
                                    <label htmlFor="news" className="text-sm text-neutral-600">Email me with news and offers</label>
                                </div>
                            </div>
                        </section>

                        {/* Shipping Address */}
                        <section>
                            <h2 className="text-lg font-semibold mb-4">Shipping Address</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input type="text" placeholder="First name" className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-1 focus:ring-black" required />
                                <input type="text" placeholder="Last name" className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-1 focus:ring-black" required />
                                <input type="text" placeholder="Address" className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-1 focus:ring-black md:col-span-2" required />
                                <input type="text" placeholder="Apartment, suite, etc. (optional)" className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-1 focus:ring-black md:col-span-2" />
                                <input type="text" placeholder="City" className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-1 focus:ring-black" required />
                                <input type="text" placeholder="Postal code" className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-1 focus:ring-black" required />
                                <input type="text" placeholder="Country" className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-1 focus:ring-black md:col-span-2" required />
                                <input type="tel" placeholder="Phone" className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-1 focus:ring-black md:col-span-2" required />
                            </div>
                        </section>

                        {/* Payment */}
                        <section>
                            <h2 className="text-lg font-semibold mb-4">Payment</h2>
                            <div className="border rounded-md p-4 flex items-center gap-4 bg-neutral-50 mb-4">
                                <CreditCard className="w-5 h-5" />
                                <span className="text-sm font-medium">Credit Card</span>
                            </div>
                            <div className="space-y-4">
                                <input type="text" placeholder="Card number" className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-1 focus:ring-black" required />
                                <div className="grid grid-cols-2 gap-4">
                                    <input type="text" placeholder="Expiration date (MM/YY)" className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-1 focus:ring-black" required />
                                    <input type="text" placeholder="Security code" className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-1 focus:ring-black" required />
                                </div>
                                <input type="text" placeholder="Name on card" className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-1 focus:ring-black" required />
                            </div>
                        </section>

                        <button
                            type="button"
                            onClick={handlePayment}
                            className="w-full bg-black text-white py-4 rounded-md font-bold text-lg hover:bg-neutral-800 transition-colors mt-8"
                        >
                            Pay ${total.toFixed(2)}
                        </button>
                    </form>
                </div>

                {/* Order Summary (Sidebar) */}
                <div className="hidden lg:block w-96 flex-shrink-0">
                    <div className="bg-neutral-50 p-8 rounded-lg sticky top-24">
                        <div className="space-y-6 mb-8">
                            {cartItems.map((item) => (
                                <div key={item.product.id} className="flex gap-4">
                                    <div className="relative w-16 h-16 bg-white rounded border overflow-hidden flex-shrink-0">
                                        <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                                        <span className="absolute -top-2 -right-2 w-5 h-5 bg-black text-white text-xs flex items-center justify-center rounded-full">
                                            {item.quantity}
                                        </span>
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="text-sm font-medium">{item.product.name}</h4>
                                        <p className="text-xs text-neutral-500">{item.product.category}</p>
                                    </div>
                                    <span className="text-sm font-medium">${(item.product.price * item.quantity).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>

                        <div className="border-t pt-4 space-y-4 text-sm">
                            <div className="flex justify-between">
                                <span className="text-neutral-600">Subtotal</span>
                                <span className="font-medium">${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-neutral-600">Shipping</span>
                                <span className="font-medium">${shipping.toFixed(2)}</span>
                            </div>
                            <div className="pt-4 border-t flex justify-between text-lg font-bold">
                                <span>Total</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
