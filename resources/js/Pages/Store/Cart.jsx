import { useCart } from '@/Context/CartContext';
import { Link } from '@inertiajs/react';

export default function Cart() {
    const {
        cart,
        removeFromCart,
        increaseQty,
        decreaseQty
    } = useCart();

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.qty,
        0
    );

    /* 🛒 Empty cart UI */
    if (cart.length === 0) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="bg-white shadow-md rounded-xl p-10 text-center max-w-md">
                    <h2 className="text-2xl font-bold mb-3">
                        Your Cart is Empty
                    </h2>
                    <p className="text-gray-600 mb-6">
                        Add some products to continue.
                    </p>
                    <Link
                        href="/"
                        className="inline-block bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
                    >
                        Continue Shopping
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-10">
            <div className="max-w-4xl mx-auto px-4">

                <h1 className="text-3xl font-extrabold mb-6 text-gray-800">
                    Your Cart
                </h1>

                <div className="bg-white rounded-xl shadow-sm border divide-y">
                    {cart.map(item => (
                        <div
                            key={item.id}
                            className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 hover:bg-gray-50 transition"
                        >
                            <div>
                                <h3 className="font-bold">{item.name}</h3>
                                <p className="text-gray-500">₹{item.price}</p>
                            </div>

                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => decreaseQty(item.id)}
                                    className="w-8 h-8 border rounded hover:bg-gray-200"
                                >
                                    −
                                </button>

                                <span className="font-semibold">
                                    {item.qty}
                                </span>

                                <button
                                    onClick={() => increaseQty(item)}
                                    className="w-8 h-8 border rounded hover:bg-gray-200"
                                >
                                    +
                                </button>
                            </div>

                            <button
                                onClick={() => removeFromCart(item.id)}
                                className="text-red-600 hover:underline"
                            >
                                Remove
                            </button>
                        </div>
                    ))}
                </div>

                <div className="bg-white rounded-xl shadow-sm border p-6 mt-6 flex justify-between items-center">
                    <div className="text-xl font-bold">
                        Total: ₹{total}
                    </div>

                    <Link
                        href="/checkout"
                        className="bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800"
                    >
                        Proceed to Checkout
                    </Link>
                </div>
            </div>
        </div>
    );
}
