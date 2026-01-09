import { useCart } from '@/Context/CartContext';

export default function ProductCard({ product }) {
    const { addToCart } = useCart();

    return (
        <div className="border rounded p-4 flex flex-col">
            <img
                src={`/storage/${product.image_url}`}
                alt={product.name}
                className="h-40 object-cover mb-3"
            />

            <h3 className="font-bold">{product.name}</h3>
            <p className="text-gray-600">₹{product.price}</p>
            <p className="text-sm text-gray-500">
                Stock: {product.stock}
            </p>

            <button
                disabled={product.stock === 0}
                onClick={() => addToCart(product)}
                className={`mt-auto px-4 py-2 rounded ${
                    product.stock === 0
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-black text-white'
                }`}
            >
                {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
        </div>
    );
}
