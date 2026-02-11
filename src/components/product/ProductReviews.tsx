import { Star } from "lucide-react";

export function ProductReviews({ reviewsCount, rating }: { reviewsCount: number; rating: number }) {
    return (
        <div className="mt-16 border-t pt-10">
            <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>

            <div className="flex items-center gap-4 mb-8">
                <div className="flex items-center gap-1 text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-5 h-5 ${i < Math.round(rating) ? "fill-current" : "text-gray-300"}`} />
                    ))}
                </div>
                <span className="text-lg font-medium">{rating} out of 5</span>
                <span className="text-neutral-500">({reviewsCount} reviews)</span>
            </div>

            <div className="space-y-8">
                {/* Mock Reviews */}
                {[1, 2].map((review) => (
                    <div key={review} className="border-b pb-8 last:border-0">
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <h4 className="font-semibold">John Doe</h4>
                                <div className="flex text-yellow-500 text-xs mt-1">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-3 h-3 fill-current" />
                                    ))}
                                </div>
                            </div>
                            <span className="text-xs text-neutral-500">2 weeks ago</span>
                        </div>
                        <p className="text-neutral-600">
                            Great product! The quality is amazing and it arrived very quickly. Would definitely recommend to a friend.
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
