import AppLayout from '@/Layouts/AppLayout';
import { Link, usePage } from '@inertiajs/react';

export default function AdminDashboard() {
    const { stats } = usePage().props;

    const cards = [
        {
            title: 'Total Orders',
            value: stats.total,
            color: 'bg-gray-800',
            link: route('admin.orders.index'),
        },
        {
            title: 'Processing',
            value: stats.processing,
            color: 'bg-yellow-500',
            link: route('admin.orders.index', { status: 'processing' }),
        },
        {
            title: 'Shipped',
            value: stats.shipped,
            color: 'bg-blue-500',
            link: route('admin.orders.index', { status: 'shipped' }),
        },
        {
            title: 'Delivered',
            value: stats.delivered,
            color: 'bg-green-600',
            link: route('admin.orders.index', { status: 'delivered' }),
        },
    ];

    return (
        <AppLayout>
            <div className="p-6 max-w-6xl mx-auto">
                <h1 className="text-3xl font-bold mb-6">
                    Admin Dashboard
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {cards.map((card, index) => (
                        <Link
                            key={index}
                            href={card.link}
                            className={`${card.color} text-white p-6 rounded-lg shadow hover:scale-105 transition`}
                        >
                            <p className="text-lg">{card.title}</p>
                            <p className="text-3xl font-bold mt-2">
                                {card.value}
                            </p>
                        </Link>
                    ))}
                </div>

                {/* Quick Actions */}
                <div className="mt-10 flex gap-4">
                    <Link
                        href={route('admin.products.index')}
                        className="bg-black text-white px-6 py-3 rounded"
                    >
                        Manage Products
                    </Link>

                    <Link
                        href={route('admin.orders.index')}
                        className="bg-gray-700 text-white px-6 py-3 rounded"
                    >
                        Manage Orders
                    </Link>
                </div>
            </div>
        </AppLayout>
    );
}
