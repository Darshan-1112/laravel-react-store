import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from '@/bootstrap';
import AppLayout from '@/Layouts/AppLayout';

export default function OrdersIndex() {
    const [orders, setOrders] = useState([]);

    // ✅ SHARP STATUS STYLING
    const badge = {
        processing: 'border-l-4 border-l-yellow-500 bg-yellow-50 text-yellow-900',
        shipped: 'border-l-4 border-l-blue-600 bg-blue-50 text-blue-900',
        delivered: 'border-l-4 border-l-green-600 bg-green-50 text-green-900',
    };

    useEffect(() => {
        axios.get('/orders').then(res => {
            setOrders(res.data.data.orders ?? []);
        });
    }, []);

    return (
        <AppLayout>
            <div className="min-h-screen bg-slate-50 px-6 py-12">
                <div className="max-w-5xl mx-auto">
                    
                    {/* ✅ HEADER SECTION */}
                    <div className="flex justify-between items-end mb-10 border-b-2 border-black pb-6">
                        <div>
                            <h1 className="text-4xl font-black uppercase tracking-tighter text-gray-900">
                                My <span className="text-blue-600">Orders</span>
                            </h1>
                            <p className="text-gray-500 font-medium text-sm mt-1 uppercase tracking-widest">
                                Track and manage your purchases
                            </p>
                        </div>
                        <Link
                            to="/"
                            className="bg-black text-white px-6 py-2 text-xs font-black uppercase tracking-widest hover:bg-blue-600 transition-all"
                        >
                            Continue Shopping
                        </Link>
                    </div>

                    {/* ✅ EMPTY STATE */}
                    {orders.length === 0 && (
                        <div className="bg-white border-2 border-dashed border-gray-200 p-20 text-center">
                            <p className="text-gray-400 font-black uppercase tracking-widest italic">
                                You haven't placed any orders yet.
                            </p>
                        </div>
                    )}

                    {/* ✅ ORDERS LIST */}
                    <div className="space-y-6">
                        {orders.map(order => (
                            <div
                                key={order.id}
                                className="relative bg-white border-2 border-gray-100 p-0 overflow-hidden shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)] hover:shadow-[6px_6px_0px_0px_rgba(37,99,235,0.1)] transition-all flex flex-col md:flex-row justify-between items-stretch"
                            >
                                {/* Left Info Section */}
                                <div className="p-6 flex-grow border-b md:border-b-0 md:border-r border-gray-100">
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className="text-[10px] font-black bg-slate-900 text-white px-2 py-0.5 uppercase tracking-widest">
                                            ID #{order.id}
                                        </span>
                                        <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">
                                            {order.tracking_code ? `Tracking: ${order.tracking_code}` : 'Awaiting Tracking'}
                                        </span>
                                    </div>
                                    <h3 className="text-2xl font-black text-slate-900 tabular-nums">
                                        ₹{order.total_price}
                                    </h3>
                                </div>

                                {/* Right Status & Action Section */}
                                <div className="flex items-center gap-6 px-6 py-4 md:py-0 bg-slate-50/50">
                                    <div className={`px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] shadow-sm ${badge[order.status]}`}>
                                        {order.status}
                                    </div>

                                    <Link
                                        to={`/orders/${order.id}`}
                                        className="flex items-center gap-2 text-blue-600 font-black uppercase text-xs tracking-widest group"
                                    >
                                        Details 
                                        <span className="group-hover:translate-x-1 transition-transform">→</span>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}