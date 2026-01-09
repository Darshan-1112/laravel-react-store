import { useForm } from '@inertiajs/react';

export default function Show({ order }) {
    const { data, setData, patch, processing } = useForm({
        status: order.status,
    });

    function updateStatus(e) {
        e.preventDefault();
        patch(route('admin.orders.update', order.id));
    }

    return (
        <div className="p-6 max-w-xl mx-auto">

            <h1 className="text-xl font-bold mb-4">
                Manage Order #{order.id}
            </h1>

            {/* ===============================
               PAYMENT + ORDER STATUS (ADDED)
            =============================== */}
            <div className="border rounded p-4 bg-white mb-4">
                <p>
                    <strong>Payment:</strong>{' '}
                    <span
                        className={
                            order.payment_status === 'paid'
                                ? 'text-green-600 font-semibold'
                                : 'text-red-600 font-semibold'
                        }
                    >
                        {order.payment_status.toUpperCase()}
                    </span>
                </p>

                <p>
                    <strong>Order Status:</strong>{' '}
                    <span className="font-semibold">
                        {order.status.toUpperCase()}
                    </span>
                </p>
            </div>

            {/* ===============================
               STATUS UPDATE FORM (UNCHANGED)
            =============================== */}
            <form onSubmit={updateStatus}>
                <select
                    value={data.status}
                    onChange={e => setData('status', e.target.value)}
                    className="border p-2 mr-3"
                >
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                </select>

                <button
                    type="submit"
                    disabled={processing}
                    className="bg-black text-white px-4 py-2 rounded"
                >
                    Update
                </button>
            </form>
        </div>
    );
}
