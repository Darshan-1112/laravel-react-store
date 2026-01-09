import { usePage, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import Carousel from '@/Components/Carousel';
import CategoryBar from '@/Components/CategoryBar';
import ProductCard from '@/Components/ProductCard';
import { useCart } from '@/Context/CartContext';

export default function Index() {
    const { products, flash } = usePage().props;
    const { cart } = useCart();

    const totalItems = cart.reduce(
        (sum, item) => sum + item.qty,
        0
    );

    return (
        <AppLayout>

            {/* Flash Message */}
            {flash?.success && (
                <div className="mb-4 p-3 bg-green-100 text-green-700 rounded">
                    {flash.success}
                </div>
            )}

            {/* Carousel */}
            <Carousel />

            {/* Category Bar */}
            {/* <CategoryBar /> */}

            {/* Cart Shortcut */}
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Products</h2>

                <Link
                    href={route('store.cart')}
                    className="bg-black text-white px-4 py-2 rounded"
                >
                    Cart ({totalItems})
                </Link>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {products.length === 0 && (
                    <p>No products found.</p>
                )}

                {products.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}
            </div>

        </AppLayout>
    );
}
