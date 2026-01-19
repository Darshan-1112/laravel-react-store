import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from '@/bootstrap';
import AppLayout from '@/Layouts/AppLayout';

export default function AdminOrderShow() {
    const { id } = useParams(); // ✅ FIX

    const [order, setOrder] = useState(null);
    const [data, setData] = useState({ status: '' });
    const [processing, setProcessing] = useState(false);

    useEffect(() => {
        axios.get(`/admin/orders/${id}`).then(res => {
            setOrder(res.data.data);
            setData({ status: res.data.data.status });
        });
    }, [id]);

    function updateStatus(e) {
        e.preventDefault();
        setProcessing(true);

        axios
            .patch(`/admin/orders/${id}`, data)
            .then(res => setOrder(res.data.data))
            .finally(() => setProcessing(false));
    }

    if (!order) return null;

    return (
        <AppLayout>
            <div className="p-6 max-w-4xl mx-auto">
                <h1 className="text-2xl font-bold mb-4">
                    Manage Order #{order.id}
                </h1>

                <div className="border rounded p-4 mb-6 bg-white">
                    <p><strong>Name:</strong> {order.name}</p>
                    <p><strong>Total:</strong> ₹{order.total_price}</p>
                    <p><strong>Tracking:</strong> {order.tracking_code}</p>
                </div>

                <form onSubmit={updateStatus} className="mb-6">
                    <select
                        value={data.status}
                        onChange={e => setData({ status: e.target.value })}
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
                        Update Status
                    </button>
                </form>

                <div className="border rounded p-4 bg-white">
                    <h2 className="font-bold mb-2">Items</h2>

                    {order.items.map(item => (
                        <div key={item.id} className="flex justify-between border-b py-2">
                            <span>{item.product?.name} × {item.qty}</span>
                            <span>₹{item.price * item.qty}</span>
                        </div>
                    ))}
                </div>
            </div>
        </AppLayout>
    );
}
