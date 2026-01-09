import { createContext, useContext, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
    const [cart, setCart] = useState([]);

    // ✅ ADD TO CART
    const addToCart = (product) => {
        setCart(prev => {
            const found = prev.find(item => item.id === product.id);

            if (found) {
                if (found.qty >= product.stock) {
                    alert('No more stock available');
                    return prev;
                }

                return prev.map(item =>
                    item.id === product.id
                        ? { ...item, qty: item.qty + 1 }
                        : item
                );
            }

            if (product.stock <= 0) {
                alert('Out of stock');
                return prev;
            }

            return [...prev, { ...product, qty: 1 }];
        });
    };

    // ✅ INCREASE QTY (+)
    const increaseQty = (product) => {
        setCart(prev =>
            prev.map(item =>
                item.id === product.id && item.qty < product.stock
                    ? { ...item, qty: item.qty + 1 }
                    : item
            )
        );
    };

    // ✅ DECREASE QTY (−)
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

    // ✅ REMOVE FULL PRODUCT
    const removeFromCart = (id) => {
        setCart(prev => prev.filter(item => item.id !== id));
    };

    // ✅ CLEAR CART
    const clearCart = () => setCart([]);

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
