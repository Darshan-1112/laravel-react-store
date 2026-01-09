import { Link, usePage } from '@inertiajs/react';
import { useCart } from '@/Context/CartContext';

export default function Navbar() {
    const { auth } = usePage().props;
    const { cart } = useCart();

    const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);

    return (
        <nav className="bg-gradient-to-r from-black via-gray-900 to-black shadow-lg sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                {/* LOGO */}
                <Link
                    href="/"
                    className="flex items-center gap-3 group"
                >
                    <img
                        src="/images/logo.png"
                        alt="LaraReact Store"
                        className="h-10 w-10 object-contain transition-transform group-hover:scale-110"
                    />
                    <span className="text-xl font-extrabold tracking-wide text-white">
                        LaraReact
                        <span className="text-blue-400">Store</span>
                    </span>
                </Link>

                {/* NAV LINKS */}
                <div className="flex items-center gap-6 text-sm font-semibold text-gray-200">

                    {/* Categories */}
                    {/* <Link className="hover:text-blue-400 transition" href="/?category=men">Men</Link>
                    <Link className="hover:text-blue-400 transition" href="/?category=women">Women</Link>
                    <Link className="hover:text-blue-400 transition" href="/?category=child">Child</Link>
                    <Link className="hover:text-blue-400 transition" href="/?category=others">Others</Link> */}

                    {/* GUEST */}
                    {!auth?.user && (
                        <>
                            <Link
                                href={route('login')}
                                className="hover:text-green-400 transition"
                            >
                                Login
                            </Link>

                            <Link
                                href={route('register')}
                                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                            >
                                Register
                            </Link>
                        </>
                    )}

                    {/* USER */}
                    {auth?.user && auth.user.role !== 'admin' && (
                        <>
                            {/* CART */}
                            <Link
                                href={route('store.cart')}
                                className="relative hover:text-yellow-400 transition"
                            >
                                Cart
                                {totalItems > 0 && (
                                    <span className="absolute -top-2 -right-3 bg-red-600 text-white text-xs px-2 py-0.5 rounded-full animate-pulse">
                                        {totalItems}
                                    </span>
                                )}
                            </Link>

                            <Link
                                href={route('orders.index')}
                                className="hover:text-blue-400 transition"
                            >
                                Orders
                            </Link>

                            <Link
                                href={route('logout')}
                                method="post"
                                as="button"
                                className="text-red-400 hover:text-red-500 transition"
                            >
                                Logout
                            </Link>
                        </>
                    )}

                    {/* ADMIN */}
                    {auth?.user && auth.user.role === 'admin' && (
                        <>
                            <Link
                                href={route('admin.dashboard')}
                                className="hover:text-green-400 transition"
                            >
                                Dashboard
                            </Link>

                            <Link
                                href={route('admin.orders.index')}
                                className="hover:text-blue-400 transition"
                            >
                                Orders
                            </Link>

                            <Link
                                href={route('admin.products.index')}
                                className="hover:text-purple-400 transition"
                            >
                                Products
                            </Link>

                            <Link
                                href={route('logout')}
                                method="post"
                                as="button"
                                className="text-red-400 hover:text-red-500 transition"
                            >
                                Logout
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}
