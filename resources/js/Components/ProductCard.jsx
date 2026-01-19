import { useState } from 'react';
import { useCart } from '@/Context/CartContext';

export default function ProductCard({ product }) {
    const { addToCart } = useCart();
    const [added, setAdded] = useState(false);

    function handleAddToCart() {
        addToCart(product);
        setAdded(true);
        setTimeout(() => setAdded(false), 1500);
    }

    return (
        <div
            className="
                relative
                bg-white
                border-l-4 border-l-blue-600 /* Colorful Accent Side */
                border-y border-r border-gray-200
                rounded-none /* Removed Rounding */
                p-4
                flex flex-col
                h-full /* Ensures all cards in a row are same height */
                shadow-[5px_5px_0px_0px_rgba(0,0,0,0.05)] /* Modern Sharp Shadow */
                hover:shadow-[5px_5px_0px_0px_rgba(37,99,235,0.2)] 
                hover:-translate-y-1
                transition-all
                duration-200
            "
        >
           
           

            {/* Sharp Image Container */}
            <div className="relative overflow-hidden bg-gray-100 mb-4 border border-gray-100">
                <img
                    src={`/storage/${product.image_url}`}
                    alt={product.name}
                    className="h-48 w-full object-cover transition duration-500 hover:scale-110"
                />
            </div>

            {/* Product Info */}
            <div className="flex flex-col flex-grow">
                <h3 className="text-md font-black text-gray-900 uppercase tracking-tight mb-1 truncate">
                    {product.name}
                </h3>

                <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-2xl font-black text-blue-600">₹{product.price}</span>
                </div>

                <p className={`text-[11px] uppercase font-bold mb-4 ${
                    product.stock === 0 ? 'text-red-600' : 'text-gray-400'
                }`}>
                    {product.stock === 0 ? 'Sold Out' : `Availability: ${product.stock} in stock`}
                </p>
            </div>

            {/* Action Button - Perfectly Aligned at Bottom */}
            <button
                disabled={product.stock === 0}
                onClick={handleAddToCart}
                className={`
                    w-full py-3 text-xs font-black uppercase tracking-widest transition-all
                    ${product.stock === 0
                        ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                        : 'bg-blue-600 text-white hover:bg-black hover:shadow-lg'
                    }
                    rounded-none /* Sharp Edges */
                `}
            >
                {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>

            <style>
                {`
                    @keyframes fadeIn {
                        from { opacity: 0; transform: translateX(10px); }
                        to { opacity: 1; transform: translateX(0); }
                    }
                    .animate-fade-in {
                        animation: fadeIn 0.3s ease-out;
                    }
                `}
            </style>
        </div>
    );
}