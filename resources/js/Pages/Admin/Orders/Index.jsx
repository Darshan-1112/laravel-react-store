import { usePage, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';

export default function AdminOrdersIndex() {
    const { orders, filters } = usePage().props;

    const isActive = status =>
        filters?.status === status ||
        (!filters?.status && status === 'all');

    return (
        <AppLayout>
            <div className="max-w-6xl mx-auto px-6 py-6">

                {/* Header */}
                <div className="flex flex-wrap items-center justify-between mb-6 gap-4">
                    <h1 className="text-3xl font-extrabold text-gray-800">
                        Orders Management
                    </h1>

                    {/* Back Button */}
                    <Link
                        href={route('admin.dashboard')}
                        className="bg-black text-white px-5 py-2 rounded-lg font-semibold hover:bg-gray-800 transition"
                    >
                        ← Back to Dashboard
                    </Link>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-3 mb-8">
                    <Link
                        href={route('admin.orders.index')}
                        className={`px-4 py-2 rounded-full text-sm font-semibold border transition
                            ${isActive('all')
                                ? 'bg-black text-white'
                                : 'bg-white text-gray-700 hover:bg-gray-100'
                            }`}
                    >
                        All
                    </Link>

                    <Link
                        href={route('admin.orders.index', { status: 'processing' })}
                        className={`px-4 py-2 rounded-full text-sm font-semibold border transition
                            ${isActive('processing')
                                ? 'bg-yellow-500 text-white'
                                : 'bg-white text-yellow-700 hover:bg-yellow-50'
                            }`}
                    >
                        Processing
                    </Link>

                    <Link
                        href={route('admin.orders.index', { status: 'shipped' })}
                        className={`px-4 py-2 rounded-full text-sm font-semibold border transition
                            ${isActive('shipped')
                                ? 'bg-blue-600 text-white'
                                : 'bg-white text-blue-600 hover:bg-blue-50'
                            }`}
                    >
                        Shipped
                    </Link>

                    <Link
                        href={route('admin.orders.index', { status: 'delivered' })}
                        className={`px-4 py-2 rounded-full text-sm font-semibold border transition
                            ${isActive('delivered')
                                ? 'bg-green-600 text-white'
                                : 'bg-white text-green-600 hover:bg-green-50'
                            }`}
                    >
                        Delivered
                    </Link>
                </div>

                {/* Orders List */}
                {orders.length === 0 && (
                    <div className="bg-white border rounded-xl p-10 text-center text-gray-500">
                        No orders found.
                    </div>
                )}

                <div className="space-y-4">
                    {orders.map(order => (
                        <div
                            key={order.id}
                            className="bg-white border rounded-xl p-5 shadow-sm hover:shadow-md transition flex flex-col sm:flex-row sm:justify-between sm:items-center"
                        >
                            {/* Order Info */}
                            <div className="mb-3 sm:mb-0">
                                <p className="text-lg font-bold text-gray-800">
                                    Order #{order.id}
                                </p>
                                <p className="text-sm text-gray-600">
                                    Status: <span className="font-semibold capitalize">{order.status}</span>
                                </p>
                                <p className="text-sm text-gray-600">
                                    Total: <span className="font-semibold">₹{order.total_price}</span>
                                </p>
                            </div>

                            {/* Action */}
                            <Link
                                href={route('admin.orders.show', order.id)}
                                className="inline-flex items-center justify-center px-5 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
                            >
                                View Order →
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </AppLayout>
    );
}
