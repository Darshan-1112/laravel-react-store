import { usePage, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';

export default function AdminDashboard() {
    const { stats } = usePage().props;

    return (
        <AppLayout>
            <div className="min-h-screen bg-gray-50 py-10 px-6">
                <div className="max-w-6xl mx-auto">

                    {/* Header */}
                    <div className="mb-10 flex flex-col sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h1 className="text-4xl font-extrabold text-gray-800">
                                Admin Dashboard
                            </h1>
                            <p className="text-gray-500 mt-2">
                                Overview of store activity & orders
                            </p>
                        </div>

                        {/* ✅ Back Button (NEW) */}
                        <Link
                            href="/"
                            className="mt-4 sm:mt-0 inline-flex items-center gap-2 text-blue-600 font-semibold hover:underline"
                        >
                            ← Back to Store
                        </Link>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">

                        {/* Total Orders */}
                        <div className="bg-white border rounded-xl shadow-sm p-6 hover:shadow-md transition">
                            <p className="text-gray-500 mb-1">
                                Total Orders
                            </p>
                            <h2 className="text-3xl font-bold text-gray-800">
                                {stats.total}
                            </h2>
                        </div>

                        {/* Processing */}
                        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 hover:shadow-md transition">
                            <p className="text-yellow-700 mb-1">
                                Processing
                            </p>
                            <h2 className="text-3xl font-bold text-yellow-800">
                                {stats.processing}
                            </h2>
                        </div>

                        {/* Shipped */}
                        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 hover:shadow-md transition">
                            <p className="text-blue-700 mb-1">
                                Shipped
                            </p>
                            <h2 className="text-3xl font-bold text-blue-800">
                                {stats.shipped}
                            </h2>
                        </div>

                        {/* Delivered */}
                        <div className="bg-green-50 border border-green-200 rounded-xl p-6 hover:shadow-md transition">
                            <p className="text-green-700 mb-1">
                                Delivered
                            </p>
                            <h2 className="text-3xl font-bold text-green-800">
                                {stats.delivered}
                            </h2>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap gap-4">
                        <Link
                            href={route('admin.products.index')}
                            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                        >
                            Manage Products
                        </Link>

                        <Link
                            href={route('admin.orders.index')}
                            className="bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-black transition"
                        >
                            Manage Orders
                        </Link>
                    </div>

                </div>
            </div>
        </AppLayout>
    );
}
