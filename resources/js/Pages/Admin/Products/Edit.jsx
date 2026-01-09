import { useForm, usePage } from '@inertiajs/react';

export default function Edit() {
    const { product, categories } = usePage().props;

    const { data, setData, post, processing, errors } = useForm({
        name: product.name || '',
        category_id: product.category_id || '',
        price: product.price || '',
        stock: product.stock || '',
        description: product.description || '',
        image: null,
        _method: 'put',
    });

    function submit(e) {
        e.preventDefault();
        post(route('admin.products.update', product.id));
    }

    return (
        <div className="p-6 max-w-xl">
            <h1 className="text-xl font-bold mb-4">Edit Product</h1>

            <form onSubmit={submit} encType="multipart/form-data">
                {/* Name */}
                <input
                    type="text"
                    className="w-full mb-3 border p-2"
                    value={data.name}
                    onChange={e => setData('name', e.target.value)}
                />
                {errors.name && <div className="text-red-500">{errors.name}</div>}

                {/* Category */}
                <select
                    className="w-full mb-3 border p-2"
                    value={data.category_id}
                    onChange={e => setData('category_id', e.target.value)}
                >
                    {categories.map(cat => (
                        <option key={cat.id} value={cat.id}>
                            {cat.name}
                        </option>
                    ))}
                </select>

                {/* Price */}
                <input
                    type="number"
                    className="w-full mb-3 border p-2"
                    value={data.price}
                    onChange={e => setData('price', e.target.value)}
                />

                {/* Stock */}
                <input
                    type="number"
                    className="w-full mb-3 border p-2"
                    value={data.stock}
                    onChange={e => setData('stock', e.target.value)}
                />

                {/* Description */}
                <textarea
                    className="w-full mb-3 border p-2"
                    value={data.description}
                    onChange={e => setData('description', e.target.value)}
                />

                {/* Existing Image */}
                {product.image_url && (
                    <img
                        src={`/storage/${product.image_url}`}
                        alt={product.name}
                        className="w-24 h-24 mb-3 object-cover"
                    />
                )}

                {/* New Image */}
                <input
                    type="file"
                    className="w-full mb-3"
                    onChange={e => setData('image', e.target.files[0])}
                />

                <button
                    type="submit"
                    disabled={processing}
                    className="bg-green-600 text-white px-4 py-2"
                >
                    Update Product
                </button>
            </form>
        </div>
    );
}
