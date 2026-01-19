import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from '@/bootstrap';

export default function Index() {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        axios.get('/admin/orders').then(res => {
            setOrders(res.data.data);
        });
    }, []);

    return (
        <div className="p-6">
            <h1 className="text-xl font-bold">All Orders</h1>

            {orders.map(order => (
                <div key={order.id} className="border p-3 mb-2">
                    <p>Order #{order.id}</p>
                    <p>Status: {order.status}</p>

                    <Link
                        to={`/admin/orders/${order.id}`}
                        className="text-blue-600"
                    >
                        Manage
                    </Link>
                </div>
            ))}
        </div>
    );
}
