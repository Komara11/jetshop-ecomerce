"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const categories = [
    {
        name: "Shop",
        href: "/shop",
        subcategories: [
            { name: "All Products", href: "/shop" },
            { name: "New Arrivals", href: "/new-arrivals" },
            { name: "Best Sellers", href: "/best-sellers" },
            { name: "Accessories", href: "/shop?category=accessories" },
            { name: "Clothing", href: "/shop?category=clothing" },
        ],
    },
    {
        name: "Collections",
        href: "/collections",
        subcategories: [
            { name: "Summer 2026", href: "/collections/summer" },
            { name: "Winter Essentials", href: "/collections/winter" },
            { name: "Minimalist", href: "/collections/minimalist" },
        ],
    },
];

const featuredImages = [
    "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2xvdGhpbmclMjBzdG9yZXxlbnwwfHwwfHx8MA%3D%3D",
    "https://images.unsplash.com/photo-1445205170230-053b83016050?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGN1YXR8ZW58MHx8MHx8fDA%3D"
];

interface MegaMenuProps {
    isOpen: boolean;
    activeCategory: string | null;
    onClose: () => void;
}

export function MegaMenu({ isOpen, activeCategory, onClose }: MegaMenuProps) {
    const pathname = usePathname();
    const category = categories.find((c) => c.name === activeCategory);

    if (!category) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    onMouseLeave={onClose}
                    className="absolute top-full left-0 w-full bg-white dark:bg-black border-b dark:border-neutral-800 shadow-lg z-40"
                >
                    <div className="container mx-auto px-4 py-8 flex gap-12">

                        {/* Links Column */}
                        <div className="w-1/4">
                            <h3 className="font-bold mb-4 text-lg">{category.name}</h3>
                            <ul className="space-y-3">
                                {category.subcategories.map((sub) => (
                                    <li key={sub.name}>
                                        <Link
                                            href={sub.href}
                                            className="text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors"
                                            onClick={onClose}
                                        >
                                            {sub.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Featured Images */}
                        <div className="flex-1 grid grid-cols-2 gap-6">
                            <div className="relative aspect-video rounded-md overflow-hidden bg-neutral-100 group">
                                <img src={featuredImages[0]} alt="Featured" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                                    <span className="text-white font-bold text-xl">New Season</span>
                                </div>
                            </div>
                            <div className="relative aspect-video rounded-md overflow-hidden bg-neutral-100 group">
                                <img src={featuredImages[1]} alt="Featured" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                                    <span className="text-white font-bold text-xl">Best Sellers</span>
                                </div>
                            </div>
                        </div>

                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
