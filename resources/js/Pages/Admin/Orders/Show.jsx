import { useForm } from '@inertiajs/react';

export default function Show({ order }) {
    const { patch, processing } = useForm();

    function updateStatus(status) {
        patch(route('admin.orders.update', order.id), {
            data: { status },
        });
    }

    return (
        <div className="p-6 max-w-xl mx-auto">

            <h1 className="text-xl font-bold mb-4">
                Manage Order #{order.id}
            </h1>

            {/* PAYMENT + STATUS INFO */}
            <div className="border rounded p-4 bg-white mb-6 space-y-2">
                <p>
                    <strong>Payment:</strong>{' '}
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

                <p>
                    <strong>Current Status:</strong>{' '}
                    <span className="font-semibold">
                        {order.status.toUpperCase()}
                    </span>
                </p>
            </div>

            {/* ADMIN STATUS BUTTONS */}
            <div className="border rounded p-4 bg-white flex gap-3 justify-between">
                <button
                    onClick={() => updateStatus('processing')}
                    disabled={processing}
                    className="px-4 py-2 rounded bg-yellow-100 text-yellow-800 font-semibold"
                >
                    Processing
                </button>

                <button
                    onClick={() => updateStatus('shipped')}
                    disabled={processing}
                    className="px-4 py-2 rounded bg-blue-100 text-blue-800 font-semibold"
                >
                    Shipped
                </button>

                <button
                    onClick={() => updateStatus('delivered')}
                    disabled={processing}
                    className="px-4 py-2 rounded bg-green-100 text-green-800 font-semibold"
                >
                    Delivered
                </button>
            </div>

        </div>
    );
}
