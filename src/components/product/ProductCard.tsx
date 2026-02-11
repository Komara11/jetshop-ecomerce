"use client";

import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Eye } from 'lucide-react';
import { useState } from 'react';
import { QuickViewModal } from './QuickViewModal';

interface ProductCardProps {
    product: Product;
    className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
    const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

    return (
        <>
            <div className={cn("group block relative", className)}>
                <div className="relative aspect-[3/4] bg-neutral-100 dark:bg-neutral-800 overflow-hidden mb-4 rounded-sm">
                    <Link href={`/product/${product.id}`}>
                        <img
                            src={product.images[0]}
                            alt={product.name}
                            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                        />
                    </Link>
                    {product.isNew && (
                        <span className="absolute top-2 left-2 bg-black text-white text-xs px-2 py-1 uppercase tracking-wider font-medium z-10">
                            New
                        </span>
                    )}
                    {/* Quick View Overlay */}
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none group-hover:pointer-events-auto">
                        <button
                            onClick={(e) => {
                                e.preventDefault();
                                setIsQuickViewOpen(true);
                            }}
                            className="bg-white text-black px-6 py-3 rounded-full font-medium flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-neutral-100"
                        >
                            <Eye className="w-4 h-4" /> Quick View
                        </button>
                    </div>
                </div>
                <div>
                    <div className="flex justify-between items-start mb-1">
                        <h3 className="text-sm font-medium text-neutral-900 dark:text-white">
                            <Link href={`/product/${product.id}`} className="hover:underline decoration-1 underline-offset-4">
                                {product.name}
                            </Link>
                        </h3>
                        <span className="text-sm font-semibold text-neutral-900 dark:text-white">${product.price.toFixed(2)}</span>
                    </div>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-2">{product.category}</p>
                </div>
            </div>

            <QuickViewModal
                product={product}
                isOpen={isQuickViewOpen}
                onClose={() => setIsQuickViewOpen(false)}
            />
        </>
    );
}
