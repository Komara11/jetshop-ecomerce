import { CartItem } from "@/components/cart/CartItem";
import { CartSummary } from "@/components/cart/CartSummary";
import { products } from "@/lib/data";

export default function CartPage() {
    // Mock cart items
    const cartItems = [
        { product: products[0], quantity: 1 },
        { product: products[2], quantity: 2 },
    ];

    const subtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

    return (
        <div className="container mx-auto px-4 py-8 md:py-12">
            <h1 className="text-3xl font-bold mb-10">Your Cart</h1>

            <div className="flex flex-col lg:flex-row gap-12">
                <div className="flex-1">
                    <div className="flex justify-between items-center mb-6 pb-2 border-b">
                        <span className="font-medium text-sm text-neutral-500">Product</span>
                        <span className="font-medium text-sm text-neutral-500">Total</span>
                    </div>

                    <div className="space-y-2">
                        {cartItems.map((item) => (
                            <CartItem key={item.product.id} item={item.product} quantity={item.quantity} />
                        ))}
                    </div>
                </div>

                <div className="lg:w-96">
                    <CartSummary subtotal={subtotal} />
                </div>
            </div>
        </div>
    );
}
