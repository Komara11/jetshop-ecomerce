import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function Hero() {
    return (
        <section className="relative h-[80vh] w-full bg-neutral-900 text-white overflow-hidden">
            <div
                className="absolute inset-0 bg-cover bg-center opacity-60"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1600")' }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

            <div className="container mx-auto px-4 h-full flex flex-col justify-center relative z-10">
                <span className="text-sm md:text-base tracking-[0.2em] uppercase mb-4 text-neutral-300">
                    New Collection 2026
                </span>
                <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                    Redefine Your <br />
                    <span className="text-neutral-400">Everyday Style.</span>
                </h1>
                <p className="max-w-xl text-lg text-neutral-300 mb-8">
                    Discover our latest collection of premium essentials designed for the modern lifestyle. Minimalist, durable, and timeless.
                </p>
                <div className="flex gap-4">
                    <Link
                        href="/shop"
                        className="px-8 py-4 bg-white text-black font-medium hover:bg-neutral-200 transition-colors flex items-center gap-2"
                    >
                        Shop Now
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                        href="/about"
                        className="px-8 py-4 border border-white/30 text-white font-medium hover:bg-white/10 transition-colors"
                    >
                        Our Story
                    </Link>
                </div>
            </div>
        </section>
    );
}
