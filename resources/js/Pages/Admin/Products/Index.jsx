import { Link, usePage, router } from '@inertiajs/react';

export default function Index() {
    const { products } = usePage().props;

    function deleteProduct(id) {
        if (confirm('Are you sure you want to delete this product?')) {
            router.delete(route('admin.products.destroy', id));
        }
    }

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-6xl mx-auto">

                {/* Header */}
                <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
                    <h1 className="text-3xl font-extrabold text-gray-800">
                        Products
                    </h1>

                    <div className="flex gap-3">
                        {/* Back Button */}
                        <Link
                            href={route('admin.dashboard')}
                            className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg font-semibold hover:bg-gray-300 transition"
                        >
                            ← Back
                        </Link>

                        {/* Add Product */}
                        <Link
                            href={route('admin.products.create')}
                            className="bg-blue-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
                        >
                            + Add Product
                        </Link>
                    </div>
                </div>

                {/* Table Card */}
                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="bg-gray-100 text-gray-700">
                                <th className="p-3 text-left">Image</th>
                                <th className="p-3 text-left">Name</th>
                                <th className="p-3 text-left">Category</th>
                                <th className="p-3 text-left">Price</th>
                                <th className="p-3 text-left">Stock</th>
                                <th className="p-3 text-center">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y">
                            {products.length === 0 && (
                                <tr>
                                    <td
                                        colSpan="6"
                                        className="text-center p-8 text-gray-500"
                                    >
                                        No products found
                                    </td>
                                </tr>
                            )}

                            {products.map(product => (
                                <tr
                                    key={product.id}
                                    className="hover:bg-gray-50 transition"
                                >
                                    {/* Image */}
                                    <td className="p-3">
                                        {product.image_url ? (
                                            <img
                                                src={`/storage/${product.image_url}`}
                                                alt={product.name}
                                                className="w-14 h-14 object-cover rounded border"
                                            />
                                        ) : (
                                            <div className="w-14 h-14 bg-gray-200 rounded flex items-center justify-center text-gray-400">
                                                N/A
                                            </div>
                                        )}
                                    </td>

                                    {/* Name */}
                                    <td className="p-3 font-semibold text-gray-800">
                                        {product.name}
                                    </td>

                                    {/* Category */}
                                    <td className="p-3 text-gray-600">
                                        {product.category?.name || '—'}
                                    </td>

                                    {/* Price */}
                                    <td className="p-3 font-medium">
                                        ₹{product.price}
                                    </td>

                                    {/* Stock */}
                                    <td className="p-3">
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                                product.stock > 0
                                                    ? 'bg-green-100 text-green-800'
                                                    : 'bg-red-100 text-red-800'
                                            }`}
                                        >
                                            {product.stock > 0
                                                ? `In Stock (${product.stock})`
                                                : 'Out of Stock'}
                                        </span>
                                    </td>

                                    {/* Actions (BUTTONS) */}
                                    <td className="p-3 text-center">
                                        <div className="flex justify-center gap-3">
                                            <Link
                                                href={route(
                                                    'admin.products.edit',
                                                    product.id
                                                )}
                                                className="bg-blue-600 text-white px-4 py-1.5 rounded-md text-sm font-semibold hover:bg-blue-700 transition"
                                            >
                                                Edit
                                            </Link>

                                            <button
                                                onClick={() =>
                                                    deleteProduct(product.id)
                                                }
                                                className="bg-red-600 text-white px-4 py-1.5 rounded-md text-sm font-semibold hover:bg-red-700 transition"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

            </div>
        </div>
    );
}
