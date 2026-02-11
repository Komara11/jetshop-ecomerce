import Link from 'next/link';
import { Facebook, Instagram, Twitter } from 'lucide-react';

export function Footer() {
    return (
        <footer className="bg-neutral-100 py-12 border-t">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="text-lg font-bold mb-4">J E T S H O P .</h3>
                        <p className="text-sm text-neutral-600">
                            Premium essentials for the modern lifestyle. Quality craftsmanship meets minimal design.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Shop</h4>
                        <ul className="space-y-2 text-sm text-neutral-600">
                            <li><Link href="/shop" className="hover:text-black transition-colors">All Products</Link></li>
                            <li><Link href="/new-arrivals" className="hover:text-black transition-colors">New Arrivals</Link></li>
                            <li><Link href="/accessories" className="hover:text-black transition-colors">Accessories</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Support</h4>
                        <ul className="space-y-2 text-sm text-neutral-600">
                            <li><Link href="/faq" className="hover:text-black transition-colors">FAQ</Link></li>
                            <li><Link href="/shipping" className="hover:text-black transition-colors">Shipping & Returns</Link></li>
                            <li><Link href="/contact" className="hover:text-black transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Follow Us</h4>
                        <div className="flex space-x-4 text-neutral-600">
                            <a href="#" className="hover:text-black transition-colors"><Instagram className="w-5 h-5" /></a>
                            <a href="#" className="hover:text-black transition-colors"><Twitter className="w-5 h-5" /></a>
                            <a href="#" className="hover:text-black transition-colors"><Facebook className="w-5 h-5" /></a>
                        </div>
                    </div>
                </div>
                <div className="mt-12 pt-8 border-t border-neutral-200 text-center text-sm text-neutral-500">
                    &copy; {new Date().getFullYear()} LUXE. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
