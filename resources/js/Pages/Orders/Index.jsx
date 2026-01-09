import { usePage, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';

export default function OrdersIndex() {
    const { orders } = usePage().props;

    const badge = {
        processing: 'bg-yellow-100 text-yellow-800',
        shipped: 'bg-blue-100 text-blue-800',
        delivered: 'bg-green-100 text-green-800',
    };

    return (
        <AppLayout>
            <div className="p-6 max-w-5xl mx-auto">
                <h1 className="text-2xl font-bold mb-6">My Orders</h1>

                {orders.length === 0 && (
                    <div className="text-gray-500">No orders yet.</div>
                )}

                {orders.map(order => (
                    <div
                        key={order.id}
                        className="border rounded p-4 mb-4 bg-white flex justify-between items-center"
                    >
                        <div>
                            <p className="font-semibold">
                                Order #{order.id}
                            </p>
                            <p className="text-sm text-gray-500">
                                Tracking: {order.tracking_code}
                            </p>
                            <p className="font-bold">
                                ₹{order.total_price}
                            </p>
                        </div>

                        <div className="flex items-center gap-4">
                            <span
                                className={`px-3 py-1 rounded-full text-sm font-semibold ${badge[order.status]}`}
                            >
                                {order.status.toUpperCase()}
                            </span>

                            <Link
                                href={route('orders.show', order.id)}
                                className="text-blue-600 font-semibold"
                            >
                                View →
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </AppLayout>
    );
}
