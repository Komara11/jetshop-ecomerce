'use client';

import Link from 'next/link';
import { ShoppingBag, User, Menu, X, Search } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { ThemeToggle } from './ThemeToggle';
import { useCartStore } from '@/lib/store';
import { CartDrawer } from '../cart/CartDrawer';

import { MegaMenu } from './MegaMenu';

export function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { items, toggleCart } = useCartStore();
    const [mounted, setMounted] = useState(false);
    const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);

    useEffect(() => {
        setMounted(true);
    }, []);

    const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);

    const handleMouseEnter = (category: string) => {
        setActiveMegaMenu(category);
    };

    const handleMouseLeave = () => {
        setActiveMegaMenu(null);
    };

    return (
        <>
            <header className="sticky top-0 z-50 w-full border-b bg-white/80 dark:bg-black/80 backdrop-blur-md supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-black/60 dark:border-neutral-800 transition-colors relative">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="text-xl font-bold tracking-tight">
                        J E T S H O P .
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8 text-sm font-medium h-full">
                        <Link href="/" className="transition-colors text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white flex items-center h-full">
                            Home
                        </Link>
                        <div
                            className="h-full flex items-center"
                            onMouseEnter={() => handleMouseEnter('Shop')}
                            onMouseLeave={handleMouseLeave}
                        >
                            <Link href="/shop" className="transition-colors text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white h-full flex items-center">
                                Shop
                            </Link>
                        </div>
                        <Link href="/new-arrivals" className="transition-colors text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white flex items-center h-full">
                            New Arrivals
                        </Link>
                        <div
                            className="h-full flex items-center"
                            onMouseEnter={() => handleMouseEnter('Collections')}
                            onMouseLeave={handleMouseLeave}
                        >
                            <Link href="/collections" className="transition-colors text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white h-full flex items-center">
                                Collections
                            </Link>
                        </div>
                    </nav>

                    {/* Icons */}
                    <div className="flex items-center gap-2 md:gap-4">
                        <ThemeToggle />

                        <div className="w-px h-6 bg-neutral-200 dark:bg-neutral-800 mx-1 hidden md:block" />

                        <button className="p-2 hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-colors" aria-label="Search">
                            <Search className="w-5 h-5" />
                        </button>
                        <button
                            onClick={toggleCart}
                            className="p-2 hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-colors relative"
                            aria-label="Cart"
                        >
                            <ShoppingBag className="w-5 h-5" />
                            {mounted && cartCount > 0 && (
                                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-black dark:bg-white text-white dark:text-black text-[10px] font-bold flex items-center justify-center rounded-full">
                                    {cartCount}
                                </span>
                            )}
                        </button>
                        <Link href="/account" className="p-2 hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-colors hidden md:block" aria-label="Account">
                            <User className="w-5 h-5" />
                        </Link>
                        <button
                            className="md:hidden p-2 hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-colors"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            aria-label="Menu"
                        >
                            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>

                {/* Mega Menu Component */}
                <div onMouseEnter={() => { }} onMouseLeave={handleMouseLeave}>
                    <MegaMenu
                        isOpen={!!activeMegaMenu}
                        activeCategory={activeMegaMenu}
                        onClose={() => setActiveMegaMenu(null)}
                    />
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden border-t bg-white dark:bg-black dark:border-neutral-800">
                        <nav className="flex flex-col p-4 space-y-4 text-sm font-medium">
                            <Link
                                href="/"
                                className="py-2 hover:text-black/70 dark:hover:text-white/70 transition-colors"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Home
                            </Link>
                            <Link
                                href="/shop"
                                className="py-2 hover:text-black/70 dark:hover:text-white/70 transition-colors"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Shop
                            </Link>
                            <Link
                                href="/new-arrivals"
                                className="py-2 hover:text-black/70 dark:hover:text-white/70 transition-colors"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                New Arrivals
                            </Link>
                            <Link
                                href="/collections"
                                className="py-2 hover:text-black/70 dark:hover:text-white/70 transition-colors"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Collections
                            </Link>
                            <Link
                                href="/account"
                                className="py-2 hover:text-black/70 dark:hover:text-white/70 transition-colors flex items-center gap-2"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                <User className="w-4 h-4" /> Account
                            </Link>
                        </nav>
                    </div>
                )}
            </header>
            <CartDrawer />
        </>
    );
}
