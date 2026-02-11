"use client";

import { Product } from "@/lib/data";
import { X } from "lucide-react";
import { ProductInfo } from "./ProductInfo";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ProductGallery } from "./ProductGallery";

interface QuickViewModalProps {
    product: Product | null;
    isOpen: boolean;
    onClose: () => void;
}

export function QuickViewModal({ product, isOpen, onClose }: QuickViewModalProps) {
    if (!isOpen || !product) return null;

    return createPortal(
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.95, opacity: 0 }}
                    onClick={(e) => e.stopPropagation()}
                    className="bg-white dark:bg-neutral-900 rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden relative flex flex-col md:flex-row"
                >
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 z-10 p-2 bg-white/80 dark:bg-black/50 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>

                    <div className="w-full md:w-1/2 bg-neutral-100 dark:bg-neutral-800 p-4 flex items-center justify-center">
                        {/* Simplified Gallery for Quick View */}
                        <div className="aspect-[3/4] w-full relative overflow-hidden rounded-md">
                            <img src={product.images[0]} alt={product.name} className="object-cover w-full h-full" />
                        </div>
                    </div>

                    <div className="w-full md:w-1/2 p-8 overflow-y-auto">
                        <ProductInfo product={product} />
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>,
        document.body
    );
}
