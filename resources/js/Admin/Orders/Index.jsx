import { Link } from '@inertiajs/react';

export default function Index({ orders }) {
    return (
        <div className="p-6">
            <h1 className="text-xl font-bold">All Orders</h1>

            {orders.map(order => (
                <div key={order.id} className="border p-3 mb-2">
                    <p>Order #{order.id}</p>
                    <p>Status: {order.status}</p>

                    <Link
                        href={route('admin.orders.show', order.id)}
                        className="text-blue-600"
                    >
                        Manage
                    </Link>
                </div>
            ))}
        </div>
    );
}
