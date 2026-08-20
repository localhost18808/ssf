// ========================
// COMPREHENSIVE MOCK DATA
// ========================

var productData = {
    freshwaterFish: [
        { id: 1, name: 'Hilsa Fish', bnName: 'ইলিশ মাছ', description: 'Premium river hilsa', origin: 'Bangladesh Rivers', price: 1250, originalPrice: 1500, image: 'https://via.placeholder.com/300x300?text=Hilsa', type: 'Fresh', rating: 4.8, reviews: 342, stock: 45, weights: ['500g', '1kg', '2kg', '5kg'], nutrition: 'Rich in Omega-3', storage: 'Refrigerate at 0-4°C' },
        { id: 2, name: 'Rui Fish', bnName: 'রুই মাছ', description: 'Large Indian carp', origin: 'Bangladesh Rivers', price: 480, originalPrice: 600, image: 'https://via.placeholder.com/300x300?text=Rui', type: 'Fresh', rating: 4.6, reviews: 289, stock: 67, weights: ['500g', '1kg', '2kg', '5kg'], nutrition: 'High protein', storage: 'Refrigerate at 0-4°C' },
        { id: 3, name: 'Katla Fish', bnName: 'কাতলা মাছ', description: 'Medium freshwater carp', origin: 'Bangladesh Rivers', price: 420, originalPrice: 500, image: 'https://via.placeholder.com/300x300?text=Katla', type: 'Fresh', rating: 4.4, reviews: 412, stock: 89, weights: ['500g', '1kg', '2kg', '5kg'], nutrition: 'Good protein source', storage: 'Refrigerate at 0-4°C' },
        { id: 4, name: 'Pabda Fish', bnName: 'পাবদা মাছ', description: 'Small river fish', origin: 'Bangladesh Rivers', price: 550, originalPrice: 700, image: 'https://via.placeholder.com/300x300?text=Pabda', type: 'Fresh', rating: 4.5, reviews: 178, stock: 56, weights: ['500g', '1kg'], nutrition: 'Rich in minerals', storage: 'Refrigerate at 0-4°C' },
        { id: 5, name: 'Koi Fish', bnName: 'কৈ মাছ', description: 'Climbing perch', origin: 'Bangladesh Ponds', price: 680, originalPrice: 850, image: 'https://via.placeholder.com/300x300?text=Koi', type: 'Fresh', rating: 4.7, reviews: 234, stock: 42, weights: ['500g', '1kg'], nutrition: 'Tender meat', storage: 'Refrigerate at 0-4°C' },
        { id: 6, name: 'Tengra Fish', bnName: 'টেংরা মাছ', description: 'Catfish specialty', origin: 'Bangladesh Rivers', price: 450, originalPrice: 550, image: 'https://via.placeholder.com/300x300?text=Tengra', type: 'Fresh', rating: 4.3, reviews: 145, stock: 34, weights: ['500g', '1kg'], nutrition: 'Good for curry', storage: 'Refrigerate at 0-4°C' },
    ],
    marineFish: [
        { id: 101, name: 'Salmon', bnName: 'স্যালমন', description: 'Atlantic farmed salmon', origin: 'Norway', price: 1450, originalPrice: 1800, image: 'https://via.placeholder.com/300x300?text=Salmon', type: 'Fresh', rating: 4.9, reviews: 567, stock: 28, weights: ['400g', '800g', '1.2kg'], nutrition: 'High Omega-3', storage: 'Refrigerate at 0-4°C' },
        { id: 102, name: 'Tuna', bnName: 'টুনা', description: 'Premium yellow-fin', origin: 'Indian Ocean', price: 1650, originalPrice: 2000, image: 'https://via.placeholder.com/300x300?text=Tuna', type: 'Fresh', rating: 4.8, reviews: 423, stock: 19, weights: ['500g', '1kg'], nutrition: 'Lean protein', storage: 'Refrigerate at 0-4°C' },
        { id: 103, name: 'Pomfret', bnName: 'পোমফ্রেট', description: 'White pomfret', origin: 'Arabian Sea', price: 1100, originalPrice: 1350, image: 'https://via.placeholder.com/300x300?text=Pomfret', type: 'Fresh', rating: 4.7, reviews: 234, stock: 51, weights: ['500g', '1kg', '2kg'], nutrition: 'Delicate taste', storage: 'Refrigerate at 0-4°C' },
        { id: 104, name: 'Mackerel', bnName: 'ম্যাকেরেল', description: 'Atlantic mackerel', origin: 'Bay of Bengal', price: 680, originalPrice: 850, image: 'https://via.placeholder.com/300x300?text=Mackerel', type: 'Fresh', rating: 4.5, reviews: 189, stock: 73, weights: ['500g', '1kg', '2kg'], nutrition: 'Rich in oils', storage: 'Refrigerate at 0-4°C' },
        { id: 105, name: 'Sea Bass', bnName: 'সী বেস', description: 'Premium sea bass', origin: 'Bay of Bengal', price: 950, originalPrice: 1200, image: 'https://via.placeholder.com/300x300?text=SeaBass', type: 'Fresh', rating: 4.6, reviews: 267, stock: 38, weights: ['500g', '1kg', '1.5kg'], nutrition: 'White meat', storage: 'Refrigerate at 0-4°C' },
        { id: 106, name: 'Snapper', bnName: 'স্ন্যাপার', description: 'Red snapper', origin: 'Arabian Sea', price: 1200, originalPrice: 1500, image: 'https://via.placeholder.com/300x300?text=Snapper', type: 'Fresh', rating: 4.8, reviews: 312, stock: 44, weights: ['500g', '1kg', '1.5kg'], nutrition: 'Firm texture', storage: 'Refrigerate at 0-4°C' },
    ],
    seafood: [
        { id: 201, name: 'Tiger Prawn', bnName: 'বাঘা চিংড়ি', description: 'Large tiger prawns', origin: 'Bangladesh Coast', price: 1200, originalPrice: 1500, image: 'https://via.placeholder.com/300x300?text=TigerPrawn', type: 'Fresh', rating: 4.9, reviews: 521, stock: 32, weights: ['250g', '500g', '1kg'], nutrition: 'High protein', storage: 'Freeze at -18°C' },
        { id: 202, name: 'White Shrimp', bnName: 'সাদা চিংড়ি', description: 'Premium white shrimp', origin: 'Bangladesh Coast', price: 980, originalPrice: 1200, image: 'https://via.placeholder.com/300x300?text=WhiteShrimp', type: 'Fresh', rating: 4.8, reviews: 456, stock: 56, weights: ['250g', '500g', '1kg'], nutrition: 'Rich protein', storage: 'Freeze at -18°C' },
        { id: 203, name: 'Mud Crab', bnName: 'কাকড়া', description: 'Live mud crab', origin: 'Mangrove Forests', price: 850, originalPrice: 1000, image: 'https://via.placeholder.com/300x300?text=MudCrab', type: 'Live', rating: 4.7, reviews: 289, stock: 18, weights: ['1pc-600g', '1pc-800g'], nutrition: 'Delicacy', storage: 'Keep in cool place' },
        { id: 204, name: 'Squid', bnName: 'অক্টোপাস', description: 'Fresh squid', origin: 'Bay of Bengal', price: 650, originalPrice: 800, image: 'https://via.placeholder.com/300x300?text=Squid', type: 'Fresh', rating: 4.5, reviews: 156, stock: 67, weights: ['300g', '600g', '1kg'], nutrition: 'Tender meat', storage: 'Refrigerate at 0-4°C' },
        { id: 205, name: 'Lobster', bnName: 'লবস্টার', description: 'Premium rock lobster', origin: 'Deep Sea', price: 3200, originalPrice: 4000, image: 'https://via.placeholder.com/300x300?text=Lobster', type: 'Premium', rating: 4.9, reviews: 89, stock: 8, weights: ['500g', '1kg'], nutrition: 'Luxury item', storage: 'Freeze at -18°C' },
        { id: 206, name: 'Octopus', bnName: 'অক্টোপাস', description: 'Baby octopus', origin: 'Indian Ocean', price: 1450, originalPrice: 1800, image: 'https://via.placeholder.com/300x300?text=Octopus', type: 'Fresh', rating: 4.6, reviews: 178, stock: 22, weights: ['500g', '1kg'], nutrition: 'Chewy texture', storage: 'Refrigerate at 0-4°C' },
    ],
    frozenSeafood: [
        { id: 301, name: 'Frozen Salmon Fillet', bnName: 'হিমায়িত স্যালমন ফিলেট', description: 'Pre-portioned fillets', origin: 'Norway', price: 1350, originalPrice: 1650, image: 'https://via.placeholder.com/300x300?text=FrozenSalmon', type: 'Frozen', rating: 4.7, reviews: 334, stock: 102, weights: ['400g', '800g'], nutrition: 'Convenient option', storage: 'Keep frozen' },
        { id: 302, name: 'Frozen Shrimp', bnName: 'হিমায়িত চিংড়ি', description: 'Pre-cooked peeled', origin: 'India', price: 750, originalPrice: 900, image: 'https://via.placeholder.com/300x300?text=FrozenShrimp', type: 'Frozen', rating: 4.6, reviews: 267, stock: 156, weights: ['500g', '1kg'], nutrition: 'Ready to cook', storage: 'Keep frozen' },
        { id: 303, name: 'Frozen Fish Blocks', bnName: 'হিমায়িত মাছের ব্লক', description: 'Mixed fish blocks', origin: 'Bangladesh', price: 420, originalPrice: 550, image: 'https://via.placeholder.com/300x300?text=FrozenFish', type: 'Frozen', rating: 4.3, reviews: 198, stock: 234, weights: ['1kg'], nutrition: 'Economy option', storage: 'Keep frozen' },
        { id: 304, name: 'Frozen Squid Rings', bnName: 'হিমায়িত স্কুইড রিংস', description: 'Ready-to-cook rings', origin: 'Vietnam', price: 550, originalPrice: 700, image: 'https://via.placeholder.com/300x300?text=FrozenSquid', type: 'Frozen', rating: 4.4, reviews: 145, stock: 89, weights: ['500g', '1kg'], nutrition: 'Convenient cuts', storage: 'Keep frozen' },
    ],
    liveFish: [
        { id: 401, name: 'Live Carp', bnName: 'জীবন্ত কার্প', description: 'Fresh live carp', origin: 'Local Farms', price: 520, originalPrice: 650, image: 'https://via.placeholder.com/300x300?text=LiveCarp', type: 'Live', rating: 4.8, reviews: 267, stock: 34, weights: ['1kg', '1.5kg', '2kg'], nutrition: 'Freshest option', storage: 'Keep alive' },
        { id: 402, name: 'Live Tilapia', bnName: 'জীবন্ত তেলাপিয়া', description: 'Live tilapia fish', origin: 'Fish Farms', price: 380, originalPrice: 450, image: 'https://via.placeholder.com/300x300?text=LiveTilapia', type: 'Live', rating: 4.6, reviews: 189, stock: 52, weights: ['500g', '1kg', '1.5kg'], nutrition: 'Ultra fresh', storage: 'Keep alive' },
        { id: 403, name: 'Live Shrimp', bnName: 'জীবন্ত চিংড়ি', description: 'Live large shrimp', origin: 'Shrimp Farms', price: 1400, originalPrice: 1800, image: 'https://via.placeholder.com/300x300?text=LiveShrimp', type: 'Live', rating: 4.9, reviews: 212, stock: 15, weights: ['500g', '1kg'], nutrition: 'Premium fresh', storage: 'Keep alive' },
    ],
    premium: [
        { id: 501, name: 'Sea Cucumber', bnName: 'সমুদ্র শসা', description: 'Premium sea cucumber', origin: 'Deep Sea', price: 2500, originalPrice: null, image: 'https://via.placeholder.com/300x300?text=SeaCucumber', type: 'Premium', rating: 5.0, reviews: 127, stock: 12, weights: ['200g', '500g'], nutrition: 'Luxury delicacy', storage: 'Refrigerate' },
        { id: 502, name: 'Caviar', bnName: 'ক্যাভিয়ার', description: 'Premium fish roe', origin: 'Russia', price: 4500, originalPrice: null, image: 'https://via.placeholder.com/300x300?text=Caviar', type: 'Premium', rating: 5.0, reviews: 78, stock: 5, weights: ['100g'], nutrition: 'Ultra-luxury', storage: 'Deep freeze' },
        { id: 503, name: 'King Prawn', bnName: 'রাজকীয় চিংড়ি', description: 'Largest premium prawns', origin: 'Deep Sea', price: 2800, originalPrice: null, image: 'https://via.placeholder.com/300x300?text=KingPrawn', type: 'Premium', rating: 5.0, reviews: 95, stock: 8, weights: ['500g', '1kg'], nutrition: 'Luxury item', storage: 'Keep frozen' },
        { id: 504, name: 'Wild Salmon', bnName: 'বন্য স্যালমন', description: 'Premium wild caught', origin: 'Alaskan Waters', price: 1850, originalPrice: null, image: 'https://via.placeholder.com/300x300?text=WildSalmon', type: 'Premium', rating: 5.0, reviews: 156, stock: 14, weights: ['500g', '1kg'], nutrition: 'Superior quality', storage: 'Keep frozen' },
    ]
};

var allProducts = productData.freshwaterFish
    .concat(productData.marineFish)
    .concat(productData.seafood)
    .concat(productData.frozenSeafood)
    .concat(productData.liveFish)
    .concat(productData.premium);

var categories = [
    { id: 'freshwater', name: 'Freshwater Fish', count: 6, icon: '🐟' },
    { id: 'marine', name: 'Marine Fish', count: 6, icon: '🐠' },
    { id: 'seafood', name: 'Seafood', count: 6, icon: '🦐' },
    { id: 'frozen', name: 'Frozen Seafood', count: 4, icon: '❄️' },
    { id: 'live', name: 'Live Fish', count: 3, icon: '✨' },
    { id: 'premium', name: 'Premium Collection', count: 4, icon: '👑' },
];

var faqs = [
    { id: 1, category: 'Orders', question: 'How do I place an order?', answer: 'Browse products, add to cart, and proceed to checkout. Create an account or continue as guest.' },
    { id: 2, category: 'Delivery', question: 'What are the delivery times?', answer: 'We offer same-day delivery for orders placed before 2 PM and next-day delivery for other orders.' },
    { id: 3, category: 'Payment', question: 'What payment methods do you accept?', answer: 'We accept cash on delivery, credit/debit cards, mobile payments (bKash, Nagad, Rocket), and online transfers.' },
    { id: 4, category: 'Freshness', question: 'How do you ensure freshness?', answer: 'All products are sourced daily, quality-checked, hygienically packed in cold chain containers, and delivered within 24 hours.' },
    { id: 5, category: 'Returns', question: 'What is your return policy?', answer: 'We offer full refunds within 7 days if the product quality is not satisfactory. Terms apply.' },
    { id: 6, category: 'Account', question: 'How do I create an account?', answer: 'Click "Register" in the header, enter your email, phone, and password. You can also login with social media.' },
];

var testimonials = [
    { id: 1, name: 'Reza Ahmed', rating: 5, text: 'Best seafood marketplace in Dhaka. Fresh products every time!', date: '2024-08-15' },
    { id: 2, name: 'Fatima Khan', rating: 5, text: 'Amazing quality and fast delivery. Highly recommended!', date: '2024-08-14' },
    { id: 3, name: 'Karim Hassan', rating: 4, text: 'Great variety and competitive prices. Will order again.', date: '2024-08-13' },
];

var blogPosts = [
    { id: 1, title: 'Health Benefits of Fish', excerpt: 'Learn why fish is essential for your health...', date: '2024-08-10', image: 'https://via.placeholder.com/400x250?text=Health+Fish' },
    { id: 2, title: 'How to Cook Frozen Seafood', excerpt: 'Expert tips for preparing frozen seafood perfectly...', date: '2024-08-08', image: 'https://via.placeholder.com/400x250?text=Cooking+Tips' },
    { id: 3, title: 'Seafood Storage Guide', excerpt: 'Proper storage methods to keep your seafood fresh...', date: '2024-08-05', image: 'https://via.placeholder.com/400x250?text=Storage+Guide' },
];

var orders = [
    { id: '#SSF102938', date: '2024-08-18', status: 'Delivered', total: 4250, items: 3, products: ['Hilsa Fish', 'Tiger Prawn', 'Salmon'] },
    { id: '#SSF102837', date: '2024-08-15', status: 'Delivered', total: 2890, items: 2, products: ['Pomfret', 'Squid'] },
    { id: '#SSF102736', date: '2024-08-12', status: 'Returned', total: 1850, items: 1, products: ['Sea Bass'] },
];

var reviewsData = [
    { id: 1, productId: 1, author: 'Reza Ahmed', rating: 5, title: 'Best Hilsa in Town', text: 'Fresh and delicious! Perfectly packed and delivered on time.', date: '2024-08-16', verified: true, images: [] },
    { id: 2, productId: 1, author: 'Sana Khan', rating: 4, title: 'Very Fresh', text: 'Good quality, though slightly more expensive than other places.', date: '2024-08-14', verified: true, images: [] },
];

var promoOffers = [
    { id: 1, title: 'First Order Discount', description: '20% off on your first purchase', code: 'WELCOME20', discount: 20, expiry: '2024-09-30', type: 'percentage' },
    { id: 2, title: 'Free Delivery', description: 'Free delivery on orders over ৳2,000', code: 'FREEDEL', discount: 0, expiry: '2024-12-31', type: 'free-delivery' },
    { id: 3, title: 'Flash Sale', description: '30% off on selected items', code: 'FLASH30', discount: 30, expiry: '2024-08-25', type: 'percentage' },
];

window.SSFData = {
    productData: productData,
    allProducts: allProducts,
    categories: categories,
    faqs: faqs,
    testimonials: testimonials,
    blogPosts: blogPosts,
    orders: orders,
    reviewsData: reviewsData,
    promoOffers: promoOffers
};
