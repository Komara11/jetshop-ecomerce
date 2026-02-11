"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
    images: string[];
}

export function ProductGallery({ images }: ProductGalleryProps) {
    const [selectedImage, setSelectedImage] = useState(0);

    return (
        <div className="flex flex-col-reverse md:flex-row gap-4">
            {/* Thumbnails */}
            <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-visible">
                {images.map((image, index) => (
                    <button
                        key={index}
                        onClick={() => setSelectedImage(index)}
                        className={cn(
                            "relative w-20 h-20 flex-shrink-0 border rounded-sm overflow-hidden transition-all",
                            selectedImage === index ? "border-black ring-1 ring-black" : "border-transparent hover:border-gray-300"
                        )}
                    >
                        <img
                            src={image}
                            alt={`Product image ${index + 1}`}
                            className="w-full h-full object-cover"
                        />
                    </button>
                ))}
            </div>

            {/* Main Image */}
            <div className="flex-1 aspect-square bg-neutral-100 rounded-sm overflow-hidden relative">
                <img
                    src={images[selectedImage]}
                    alt="Product main image"
                    className="w-full h-full object-cover"
                />
            </div>
        </div>
    );
}
