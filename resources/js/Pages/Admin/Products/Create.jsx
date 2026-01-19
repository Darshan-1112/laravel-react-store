import { useEffect, useState } from 'react';
import axios from '@/bootstrap';

export default function Create() {
    const [categories, setCategories] = useState([]);

    const [data, setData] = useState({
        name: '',
        category_id: '',
        price: '',
        stock: '',
        description: '',
        image: null,
    });

    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState({});


useEffect(() => {
    axios.get('/admin/products/create')
        .then(res => {
            setCategories(
                Array.isArray(res.data?.data?.categories)
                    ? res.data.data.categories
                    : []
            );
        })
        .catch(() => {
            setCategories([]);
        });
}, []);



    function submit(e) {
        e.preventDefault();
        setProcessing(true);
        setErrors({});

        const formData = new FormData();
        Object.keys(data).forEach(key => {
            formData.append(key, data[key]);
        });

        axios
            .post('/admin/products', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            })
            .then(() => {
                window.location.href = '/admin/products';
            })
            .catch(err => {
                if (err.response?.data?.errors) {
                    setErrors(err.response.data.errors);
                }
            })
            .finally(() => {
                setProcessing(false);
            });
    }

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center py-10">
            <div className="bg-white shadow-xl rounded-2xl w-full max-w-2xl p-8">
                {/* Header */}
                <h1 className="text-2xl font-extrabold text-gray-800 mb-6 text-center">
                    Add New Product
                </h1>

                <form
                    onSubmit={submit}
                    encType="multipart/form-data"
                    className="space-y-4"
                >
                    {/* Product Name */}
                    <div>
                        <label className="block font-semibold mb-1">
                            Product Name
                        </label>
                        <input
                            type="text"
                            placeholder="Enter product name"
                            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                            value={data.name}
                            onChange={e =>
                                setData({ ...data, name: e.target.value })
                            }
                        />
                        {errors.name && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.name}
                            </p>
                        )}
                    </div>

                    {/* Category */}
                    <div>
                        <label className="block font-semibold mb-1">
                            Category
                        </label>
                        <select
                            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                            value={data.category_id}
                            onChange={e =>
                                setData({
                                    ...data,
                                    category_id: e.target.value,
                                })
                            }
                        >
                            <option value="">Select Category</option>
                            {categories.map(cat => (
                                <option key={cat.id} value={cat.id}>
                                    {cat.name}
                                </option>
                            ))}
                        </select>
                        {errors.category_id && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.category_id}
                            </p>
                        )}
                    </div>

                    {/* Price & Stock */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block font-semibold mb-1">
                                Price
                            </label>
                            <input
                                type="number"
                                placeholder="₹ Price"
                                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                                value={data.price}
                                onChange={e =>
                                    setData({
                                        ...data,
                                        price: e.target.value,
                                    })
                                }
                            />
                            {errors.price && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.price}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block font-semibold mb-1">
                                Stock
                            </label>
                            <input
                                type="number"
                                placeholder="Available stock"
                                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                                value={data.stock}
                                onChange={e =>
                                    setData({
                                        ...data,
                                        stock: e.target.value,
                                    })
                                }
                            />
                            {errors.stock && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.stock}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block font-semibold mb-1">
                            Description
                        </label>
                        <textarea
                            rows="4"
                            placeholder="Product description"
                            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                            value={data.description}
                            onChange={e =>
                                setData({
                                    ...data,
                                    description: e.target.value,
                                })
                            }
                        />
                    </div>

                    {/* Image */}
                    <div>
                        <label className="block font-semibold mb-1">
                            Product Image
                        </label>
                        <input
                            type="file"
                            className="w-full border rounded-lg px-4 py-2 bg-white"
                            onChange={e =>
                                setData({
                                    ...data,
                                    image: e.target.files[0],
                                })
                            }
                        />
                    </div>

                    {/* Submit */}
                    <div className="pt-4">
                        <button
                            type="submit"
                            disabled={processing}
                            className={`w-full py-3 rounded-lg font-semibold text-white transition
                                ${
                                    processing
                                        ? 'bg-gray-400 cursor-not-allowed'
                                        : 'bg-blue-600 hover:bg-blue-700 hover:scale-[1.01]'
                                }`}
                        >
                            {processing
                                ? 'Saving Product…'
                                : 'Save Product'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
