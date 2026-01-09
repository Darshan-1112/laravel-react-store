import { Link, usePage } from '@inertiajs/react';

export default function Navbar() {
    const { auth } = usePage().props;

    return (
        <nav className="bg-white shadow">
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">

                {/* Logo */}
                <Link href="/" className="text-xl font-bold text-black">
                    LaraReact Store
                </Link>

                {/* Navigation */}
                <div className="flex items-center gap-6">

                    {/* Categories (Public) */}
                    <Link href="/" className="hover:text-blue-600">Men</Link>
                    <Link href="/" className="hover:text-blue-600">Women</Link>
                    <Link href="/" className="hover:text-blue-600">Child</Link>
                    <Link href="/" className="hover:text-blue-600">Others</Link>

                    {/* Guest */}
                    {!auth?.user && (
                        <>
                            <Link
                                href={route('login')}
                                className="text-gray-700 hover:text-black"
                            >
                                Login
                            </Link>

                            <Link
                                href={route('register')}
                                className="bg-black text-white px-4 py-2 rounded"
                            >
                                Register
                            </Link>
                        </>
                    )}

                    {/* User */}
                    {auth?.user && auth.user.role !== 'admin' && (
                        <>
                            <Link href={route('store.cart')}>
                                Cart
                            </Link>

                            <Link href={route('orders.index')}>
                                Orders
                            </Link>

                            <Link
                                href={route('logout')}
                                method="post"
                                as="button"
                                className="text-red-600"
                            >
                                Logout
                            </Link>
                        </>
                    )}

                    {/* Admin */}
                    {auth?.user && auth.user.role === 'admin' && (
                        <>
                            <Link
                                href={route('admin.orders.index')}
                                className="font-semibold"
                            >
                                Admin Panel
                            </Link>

                            <Link
                                href={route('logout')}
                                method="post"
                                as="button"
                                className="text-red-600"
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
