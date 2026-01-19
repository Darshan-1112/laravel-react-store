import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from '@/bootstrap';
import AppLayout from '@/Layouts/AppLayout';

export default function AdminOrdersIndex() {
    const [orders, setOrders] = useState([]);
    const [filters, setFilters] = useState({});
    const [searchParams] = useSearchParams();

    const status = searchParams.get('status');

    useEffect(() => {
        axios
            .get('/admin/orders', {
                params: status ? { status } : {},
            })
            .then(res => {
                setOrders(res.data.data.orders ?? res.data.data);
                setFilters(res.data.data.filters ?? { status });
            });
    }, [status]);

    const isActive = statusValue =>
        filters?.status === statusValue ||
        (!filters?.status && statusValue === 'all');

    // ✅ STYLISH STATUS COLORS (TABLE ADAPTED)
    const statusColor = status => {
        switch (status) {
            case 'processing':
                return 'border-l-4 border-l-yellow-500 bg-yellow-50 text-yellow-900';
            case 'shipped':
                return 'border-l-4 border-l-blue-600 bg-blue-50 text-blue-900';
            case 'delivered':
                return 'border-l-4 border-l-green-600 bg-green-50 text-green-900';
            default:
                return 'border-l-4 border-l-gray-400 bg-gray-50 text-gray-700';
        }
    };

    return (
        <AppLayout>
            <div className="min-h-screen bg-white px-6 py-10">
                <div className="max-w-7xl mx-auto">

                    {/* ✅ HEADER SECTION */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b-2 border-black pb-6">
                        <div>
                            <h1 className="text-5xl font-black text-gray-900 uppercase tracking-tighter">
                                Orders <span className="text-blue-600">Management</span>
                            </h1>
                            <p className="text-gray-500 mt-2 font-medium tracking-wide uppercase text-xs">
                                Command Center / Customer Transactions
                            </p>
                        </div>

                        <Link
                            to="/admin/dashboard"
                            className="inline-flex items-center gap-2 bg-black text-white px-8 py-3 rounded-none font-black uppercase tracking-widest hover:bg-blue-600 transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)] active:translate-y-1 active:shadow-none"
                        >
                            ← Dashboard
                        </Link>
                    </div>

                    {/* ✅ FILTERS */}
                    <div className="flex flex-wrap gap-4 mb-8">
                        {[
                            { label: 'All Orders', val: 'all', path: '/admin/orders' },
                            { label: 'Processing', val: 'processing', path: '/admin/orders?status=processing' },
                            { label: 'Shipped', val: 'shipped', path: '/admin/orders?status=shipped' },
                            { label: 'Delivered', val: 'delivered', path: '/admin/orders?status=delivered' }
                        ].map((btn) => (
                            <Link
                                key={btn.val}
                                to={btn.path}
                                className={`px-6 py-2 rounded-none text-xs font-black uppercase tracking-widest border-2 transition-all
                                    ${isActive(btn.val)
                                        ? 'bg-black text-white border-black shadow-[4px_4px_0px_0px_rgba(37,99,235,1)]'
                                        : 'bg-white text-gray-900 border-gray-200 hover:border-black'
                                    }`}
                            >
                                {btn.label}
                            </Link>
                        ))}
                    </div>

                    {/* ✅ TABLE DESIGNED FORMAT */}
                    <div className="bg-white border-2 border-black rounded-none overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,0.05)]">
                        <table className="w-full text-sm border-collapse">
                            <thead>
                                <tr className="bg-black text-white">
                                    <th className="p-4 text-left uppercase tracking-widest text-[10px] font-black">Order ID</th>
                                    <th className="p-4 text-left uppercase tracking-widest text-[10px] font-black">Grand Total</th>
                                    <th className="p-4 text-left uppercase tracking-widest text-[10px] font-black">Status Manifest</th>
                                    <th className="p-4 text-right uppercase tracking-widest text-[10px] font-black">Operations</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {orders.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className="p-20 text-center">
                                            <p className="text-sm font-black uppercase tracking-[0.3em] text-gray-400">
                                                No active records found
                                            </p>
                                        </td>
                                    </tr>
                                ) : (
                                    orders.map(order => (
                                        <tr key={order.id} className="hover:bg-gray-50 transition-colors group">
                                            <td className="p-4">
                                                <div className="flex flex-col">
                                                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">ID Tag</span>
                                                    <span className="text-lg font-black text-gray-900 tracking-tighter">#{order.id}</span>
                                                </div>
                                            </td>
                                            <td className="p-4">
                                                <div className="flex flex-col">
                                                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Valuation</span>
                                                    <span className="text-lg font-black text-blue-600 tracking-tighter">₹{order.total_price}</span>
                                                </div>
                                            </td>
                                            <td className="p-4">
                                                <div className={`inline-block px-3 py-1.5 text-[10px] font-black uppercase tracking-widest shadow-sm ${statusColor(order.status)}`}>
                                                    {order.status}
                                                </div>
                                            </td>
                                            <td className="p-4 text-right">
                                                <Link
                                                    to={`/admin/orders/${order.id}`}
                                                    className="inline-flex items-center gap-3 px-6 py-2.5 bg-black text-white font-black uppercase text-[10px] tracking-widest transition-all hover:bg-blue-600 hover:shadow-lg active:translate-y-0.5"
                                                >
                                                    View Details <span>→</span>
                                                </Link>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}