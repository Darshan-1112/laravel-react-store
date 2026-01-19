import { createContext, useContext, useState } from 'react';
import { createPortal } from 'react-dom';

const CartContext = createContext(null);

export function CartProvider({ children }) {
    const [cart, setCart] = useState([]);

    // 🔔 GLOBAL MESSAGE STATE
    const [message, setMessage] = useState(null);

    const showMessage = (text, type = 'success') => {
        setMessage({ text, type });
        setTimeout(() => setMessage(null), 2000);
    };

    // ✅ ADD TO CART (GLOBAL MESSAGE ONLY)
    const addToCart = (product) => {
        setCart(prev => {
            const found = prev.find(item => item.id === product.id);

            if (found) {
                if (found.qty >= product.stock) {
                    showMessage('No more stock available', 'error');
                    return prev;
                }

                showMessage('Product added to cart');
                return prev.map(item =>
                    item.id === product.id
                        ? { ...item, qty: item.qty + 1 }
                        : item
                );
            }

            if (product.stock <= 0) {
                showMessage('Out of stock', 'error');
                return prev;
            }

            showMessage('Product added to cart');
            return [...prev, { ...product, qty: 1 }];
        });
    };

    const increaseQty = (product) => {
        setCart(prev =>
            prev.map(item =>
                item.id === product.id && item.qty < product.stock
                    ? { ...item, qty: item.qty + 1 }
                    : item
            )
        );
    };

    const decreaseQty = (id) => {
        setCart(prev =>
            prev
                .map(item =>
                    item.id === id
                        ? { ...item, qty: item.qty - 1 }
                        : item
                )
                .filter(item => item.qty > 0)
        );
    };

    const removeFromCart = (id) => {
        setCart(prev => prev.filter(item => item.id !== id));
    };

    const clearCart = () => {
        setCart([]);
    };

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                increaseQty,
                decreaseQty,
                removeFromCart,
                clearCart,
            }}
        >
            {children}

            {/* ✅ ONLY GLOBAL TOP-RIGHT MESSAGE */}
            {message &&
                createPortal(
                    <div
                        className={`
                            fixed top-6 right-6 z-[9999]
                            min-w-[280px] max-w-sm
                            px-6 py-4
                            rounded-xl
                            shadow-2xl
                            text-center
                            text-white
                            font-semibold
                            ${message.type === 'error'
                                ? 'bg-red-600'
                                : 'bg-green-600'}
                        `}
                    >
                        {message.text}
                    </div>,
                    document.body
                )}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error('useCart must be used inside CartProvider');
    }

    return context;
}
