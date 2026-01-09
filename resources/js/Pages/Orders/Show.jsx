import { usePage, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { useState } from 'react';

export default function OrderShow() {
    const { order } = usePage().props;
    const [downloading, setDownloading] = useState(false);

    const badge = {
        processing: 'bg-yellow-100 text-yellow-800 border-yellow-300',
        shipped: 'bg-blue-100 text-blue-800 border-blue-300',
        delivered: 'bg-green-100 text-green-800 border-green-300',
    };

    function downloadInvoice() {
        setDownloading(true);

        setTimeout(() => {
            window.location.href = route('orders.invoice', order.id);
            setDownloading(false);
        }, 500);
    }

    return (
        <AppLayout>
            <div className="min-h-screen bg-gray-50 py-10">
                <div className="max-w-5xl mx-auto px-4">

                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-8">
                        <h1 className="text-3xl font-extrabold text-gray-800">
                            Order #{order.id}
                        </h1>

                        <span className={`mt-3 md:mt-0 inline-flex items-center px-4 py-1.5 rounded-full text-sm font-bold border ${badge[order.status]}`}>
                            {order.status.toUpperCase()}
                        </span>
                    </div>

                    {/* Order Summary Card */}
                    <div className="bg-white rounded-xl shadow-sm border p-6 mb-8 transition hover:shadow-md">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            <div>
                                <p className="text-sm text-gray-500">Tracking Code</p>
                                <p className="font-semibold text-gray-800">
                                    {order.tracking_code}
                                </p>
                            </div>

                            <div className="md:text-right">
                                <p className="text-sm text-gray-500">Total Amount</p>
                                <p className="text-2xl font-bold text-gray-900">
                                    ₹{order.total_price}
                                </p>
                            </div>

                        </div>
                    </div>

                    {/* Items Card */}
                    <div className="bg-white rounded-xl shadow-sm border p-6 mb-8">
                        <h2 className="text-xl font-bold text-gray-800 mb-4">
                            Ordered Items
                        </h2>

                        <div className="divide-y">
                            {order.items.map(item => (
                                <div
                                    key={item.id}
                                    className="flex justify-between items-center py-4 hover:bg-gray-50 px-2 rounded transition"
                                >
                                    <div>
                                        <p className="font-semibold text-gray-800">
                                            {item.product?.name}
                                        </p>
                                        <p className="text-sm text-gray-500">
                                            Quantity: {item.qty}
                                        </p>
                                    </div>

                                    <p className="font-bold text-gray-800">
                                        ₹{item.price * item.qty}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Actions */}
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
            </div>
        </AppLayout>
    );
}
