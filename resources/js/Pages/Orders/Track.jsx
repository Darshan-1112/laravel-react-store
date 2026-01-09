import { Link, usePage } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { useState } from 'react';

export default function Track({ order }) {
    const statusColor = {
        processing: 'bg-yellow-100 text-yellow-800',
        shipped: 'bg-blue-100 text-blue-800',
        delivered: 'bg-green-100 text-green-800',
    };
    const [downloading, setDownloading] = useState(false);

    function downloadInvoice() {
        setDownloading(true);

        setTimeout(() => {
            window.location.href = route('orders.invoice', order.id);
            setDownloading(false);
        }, 500);
    }
    return (
        <AppLayout>
            <div className="p-6 max-w-4xl mx-auto">

                <h1 className="text-2xl font-bold mb-6">
                    Order #{order.id}
                </h1>

                {/* STATUS + TRACKING */}
                <div className="border rounded p-4 mb-6 bg-white flex justify-between items-center">
                    <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${statusColor[order.status]}`}
                    >
                        {order.status.toUpperCase()}
                    </span>

                    <span className="text-gray-500">
                        Tracking: {order.tracking_code}
                    </span>
                </div>

                {/* PAYMENT */}
                <div className="border rounded p-4 bg-white mb-6">
                    <p>
                        <strong>Payment Method:</strong>{' '}
                        {order.payment_method ?? '—'}
                    </p>
                    <p>
                        <strong>Payment Status:</strong>{' '}
                        <span
                            className={
                                order.payment_status === 'paid'
                                    ? 'text-green-600 font-semibold'
                                    : 'text-red-600 font-semibold'
                            }
                        >
                            {order.payment_status?.toUpperCase() || 'PENDING'}
                        </span>
                    </p>
                </div>

                {/* ITEMS */}
                <div className="border rounded p-4 bg-white mb-6">
                    <h2 className="font-bold mb-3">Items</h2>

                    {order.items.map(item => (
                        <div
                            key={item.id}
                            className="flex justify-between border-b py-2"
                        >
                            <div>
                                <p className="font-semibold">
                                    {item.product.name}
                                </p>
                                <p className="text-sm text-gray-500">
                                    Qty: {item.qty}
                                </p>
                            </div>

                            <p className="font-semibold">
                                ₹{item.price * item.qty}
                            </p>
                        </div>
                    ))}
                </div>

                {/* <Link
                    href="/"
                    className="inline-block bg-black text-white px-6 py-3 rounded-lg"
                >
                    ← Back to Home
                </Link> */}
                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                        <button
                            onClick={downloadInvoice}
                            disabled={downloading}
                            className={`inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold text-white transition-all
                                ${downloading
                                    ? 'bg-gray-400 cursor-not-allowed'
                                    : 'bg-black hover:bg-gray-800 hover:scale-[1.02]'
                                }`}
                        >
                            {downloading ? 'Preparing Invoice…' : 'Download Invoice'}
                        </button>

                        {/* <Link
                            href={route('orders.index')}
                            className="text-blue-600 font-semibold hover:underline hover:text-blue-800 transition"
                        >
                            ← Back to Orders
                        </Link> */}
                    </div>
            </div>
        </AppLayout>
    );
}
