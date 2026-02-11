export type Product = {
    id: string;
    name: string;
    description: string;
    price: number;
    rating: number;
    reviewsCount: number;
    category: string;
    images: string[];
    isNew?: boolean;
};

export const categories = [
    'All',
    'Electronics',
    'Fashion',
    'Home & Living',
    'Accessories',
];

export const products: Product[] = [
    {
        id: '1',
        name: 'Premium Leather Backpack',
        description: 'Handcrafted leather backpack with padded laptop compartment and multiple pockets for organization. Durable and stylish for daily commute or travel.',
        price: 199.99,
        rating: 4.8,
        reviewsCount: 124,
        category: 'Fashion',
        images: [
            'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=800',
            'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800'
        ],
        isNew: true,
    },
    {
        id: '2',
        name: 'Wireless Noise-Cancelling Headphones',
        description: 'Immersive sound experience with active noise cancellation. 30-hour battery life and comfortable ear cushions.',
        price: 299.00,
        rating: 4.9,
        reviewsCount: 89,
        category: 'Electronics',
        images: [
            'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800',
            'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=800'
        ],
    },
    {
        id: '3',
        name: 'Minimalist Wrist Watch',
        description: 'Elegant minimalist design with genuine leather strap and reliable quartz movement. Water-resistant up to 30 meters.',
        price: 149.50,
        rating: 4.6,
        reviewsCount: 45,
        category: 'Accessories',
        images: [
            'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=800',
            'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&q=80&w=800'
        ],
    },
    {
        id: '4',
        name: 'Smart Home Speaker',
        description: 'Voice-controlled smart speaker with high-fidelity audio. Controls your smart home devices and plays your favorite music.',
        price: 99.99,
        rating: 4.7,
        reviewsCount: 230,
        category: 'Electronics',
        images: [
            'https://images.unsplash.com/photo-1589492477829-5e65395b66cc?auto=format&fit=crop&q=80&w=800',
        ],
    },
    {
        id: '5',
        name: 'Modern Coffee Table',
        description: 'Sleek and sturdy coffee table made from sustainable oak wood. Perfect centerpiece for your living room.',
        price: 249.00,
        rating: 4.5,
        reviewsCount: 34,
        category: 'Home & Living',
        images: [
            'https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&q=80&w=800',
        ],
    },
    {
        id: '6',
        name: 'Designer Sunglasses',
        description: 'UV protection with a classic frame design. Lightweight and distinct style for any occasion.',
        price: 129.00,
        rating: 4.8,
        reviewsCount: 67,
        category: 'Accessories',
        images: [
            'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=800',
        ],
    },
    {
        id: '7',
        name: 'Ceramic Plant Pot',
        description: 'Handcrafted ceramic pot with a minimalist texture. Ideal for indoor plants and succulents.',
        price: 35.00,
        rating: 4.9,
        reviewsCount: 156,
        category: 'Home & Living',
        images: [
            'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&q=80&w=800',
        ],
    },
    {
        id: '8',
        name: 'Mechanical Keyboard',
        description: 'High-performance mechanical keyboard with customizable RGB lighting and tactile switches for typing enthusiasts.',
        price: 159.00,
        rating: 4.7,
        reviewsCount: 210,
        category: 'Electronics',
        images: [
            'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=800',
        ],
        isNew: true,
    },
];
