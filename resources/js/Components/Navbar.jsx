import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from '@/bootstrap';
import { useCart } from '@/Context/CartContext';

export default function Navbar() {
    const { cart } = useCart();
    const [auth, setAuth] = useState(null);

    const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);

    useEffect(() => {
        const token = localStorage.getItem('token');
        const user = localStorage.getItem('user');

        if (!token || !user) {
            setAuth(null);
            return;
        }
        setAuth({ user: JSON.parse(user) });
    }, []);

    const logout = () => {
        axios.post('/logout')
            .finally(() => {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                delete axios.defaults.headers.common['Authorization'];
                setAuth(null);
                window.location.href = '/';
            });
    };

    return (
        <nav className="bg-slate-950 border-b-2 border-slate-800 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                
                {/* ✅ LOGO SECTION */}
                <Link to="/" className="flex items-center gap-3 group">
                    <div className="bg-blue-600 p-1.5 transition-transform group-hover:rotate-3 shadow-[2px_2px_0px_0px_rgba(255,255,255,0.2)]">
                        <img
                            src="/images/logo.png"
                            alt="Logo"
                            className="h-8 w-8 object-contain brightness-0 invert"
                        />
                    </div>
                    <span className="text-2xl font-black uppercase tracking-tighter text-white">
                        LaraReact
                        <span className="text-blue-500 ml-1">Store</span>
                    </span>
                </Link>

                {/* ✅ NAVIGATION LINKS */}
                <div className="flex items-center gap-6">
                    
                    {/* GUEST LINKS */}
                    {!auth?.user && (
                        <div className="flex items-center gap-5">
                            <Link to="/login" className="text-xs font-black uppercase tracking-widest text-slate-300 hover:text-white transition-colors">
                                Login
                            </Link>
                            <Link
                                to="/register"
                                className="bg-white text-slate-950 px-5 py-2 text-xs font-black uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all shadow-[4px_4px_0px_0px_rgba(59,130,246,1)] active:translate-y-1 active:shadow-none"
                            >
                                Register
                            </Link>
                        </div>
                    )}

                    {/* USER LINKS */}
                    {auth?.user && auth.user.role !== 'admin' && (
                        <div className="flex items-center gap-8">
                            <Link
                                to="/cart"
                                className="relative text-xs font-black uppercase tracking-[0.2em] text-slate-200 hover:text-blue-500 transition-colors"
                            >
                                Cart
                                {totalItems > 0 && (
                                    <span className="absolute -top-3 -right-5 bg-blue-600 text-white text-[9px] px-1.5 py-0.5 font-black animate-pulse shadow-md">
                                        {totalItems}
                                    </span>
                                )}
                            </Link>

                            <Link
                                to="/orders"
                                className="text-xs font-black uppercase tracking-[0.2em] text-slate-200 hover:text-blue-500 transition-colors"
                            >
                                Orders
                            </Link>

                            <button
                                onClick={logout}
                                className="text-xs font-black uppercase tracking-[0.2em] text-rose-500 hover:text-white hover:bg-rose-600 border border-rose-900/50 px-3 py-1.5 transition-all"
                            >
                                Logout
                            </button>
                        </div>
                    )}

                    {/* ADMIN LINKS */}
                    {auth?.user && auth.user.role === 'admin' && (
                        <div className="flex items-center gap-6">
                            <Link to="/admin/dashboard" className="text-xs font-black uppercase tracking-widest text-emerald-500 hover:text-white transition-colors border-r border-slate-700 pr-6">
                                Dashboard
                            </Link>
                            <Link to="/admin/orders" className="text-xs font-black uppercase tracking-widest text-slate-300 hover:text-white transition-colors">
                                Orders
                            </Link>
                            <Link to="/admin/products" className="text-xs font-black uppercase tracking-widest text-slate-300 hover:text-white transition-colors">
                                Inventory
                            </Link>
                            <button
                                onClick={logout}
                                className="bg-rose-600 text-white px-4 py-2 text-xs font-black uppercase tracking-widest hover:bg-rose-700 transition-all shadow-[3px_3px_0px_0px_rgba(0,0,0,0.3)]"
                            >
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}