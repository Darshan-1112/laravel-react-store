import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from '@/bootstrap';
import AppLayout from '@/Layouts/AppLayout';

export default function Edit() {
    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [categories, setCategories] = useState([]);

    const [data, setData] = useState({
        name: '',
        category_id: '',
        price: '',
        stock: '',
        description: '',
        image: null,
        _method: 'put',
    });

    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        axios
            .get(`/admin/products/${id}/edit`)
            .then(res => {
                const fetchedData = res.data?.data;
                if (!fetchedData) return;

                setProduct(fetchedData.product);
                setCategories(Array.isArray(fetchedData.categories) ? fetchedData.categories : []);

                setData({
                    name: fetchedData.product.name ?? '',
                    category_id: fetchedData.product.category_id ?? '',
                    price: fetchedData.product.price ?? '',
                    stock: fetchedData.product.stock ?? '',
                    description: fetchedData.product.description ?? '',
                    image: null,
                    _method: 'put',
                });
            })
            .catch(() => {
                setProduct(null);
                setCategories([]);
            });
    }, [id]);

    function submit(e) {
        e.preventDefault();
        setProcessing(true);
        setErrors({});

        const formData = new FormData();
        Object.keys(data).forEach(key => {
            if (data[key] !== null) {
                formData.append(key, data[key]);
            }
        });

        axios
            .post(`/admin/products/${id}`, formData, {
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

    if (!product) {
        return (
            <AppLayout>
                <div className="flex items-center justify-center min-h-screen">
                    <p className="font-black uppercase tracking-widest text-slate-400 animate-pulse">Loading System Records...</p>
                </div>
            </AppLayout>
        );
    }

    return (
        <AppLayout>
            <div className="min-h-screen bg-gradient-to-br from-slate-100 to-zinc-200 px-6 py-10">
                <div className="max-w-4xl mx-auto">
                    
                    {/* ✅ HEADER SECTION */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 border-b-4 border-slate-900 pb-6">
                        <div>
                            <span className="text-blue-600 font-black text-xs uppercase tracking-[0.4em] mb-2 block">
                                Editor Mode
                            </span>
                            <h1 className="text-5xl font-black text-slate-900 uppercase tracking-tighter leading-none">
                                Modify <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-600">Product</span>
                            </h1>
                        </div>
                        <Link
                            to="/admin/products"
                            className="inline-flex items-center bg-white text-slate-900 border-2 border-slate-900 px-6 py-2 rounded-none font-black uppercase tracking-widest text-[10px] hover:bg-slate-900 hover:text-white transition-all shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] active:shadow-none"
                        >
                            ← Cancel & Exit
                        </Link>
                    </div>

                    {/* ✅ FORM CONTAINER */}
                    <div className="bg-white border-[3px] border-slate-900 p-8 shadow-[12px_12px_0px_0px_rgba(15,23,42,0.1)]">
                        <form onSubmit={submit} encType="multipart/form-data" className="space-y-6">
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Name */}
                                <div className="md:col-span-2">
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Product Name</label>
                                    <input
                                        type="text"
                                        className="w-full bg-slate-50 border-2 border-slate-200 p-3 rounded-none focus:border-blue-600 focus:outline-none font-bold text-slate-900 transition-all"
                                        value={data.name}
                                        onChange={e => setData({ ...data, name: e.target.value })}
                                    />
                                    {errors.name && <p className="text-rose-600 text-[10px] font-black uppercase mt-1">{errors.name}</p>}
                                </div>

                                {/* Category */}
                                <div>
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">System Segment</label>
                                    <select
                                        className="w-full bg-slate-50 border-2 border-slate-200 p-3 rounded-none focus:border-blue-600 focus:outline-none font-bold text-slate-900 transition-all appearance-none"
                                        value={data.category_id}
                                        onChange={e => setData({ ...data, category_id: e.target.value })}
                                    >
                                        <option value="">Select Category</option>
                                        {categories.map(cat => (
                                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Price */}
                                <div>
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Valuation (₹)</label>
                                    <input
                                        type="number"
                                        className="w-full bg-slate-50 border-2 border-slate-200 p-3 rounded-none focus:border-blue-600 focus:outline-none font-bold text-slate-900 transition-all"
                                        value={data.price}
                                        onChange={e => setData({ ...data, price: e.target.value })}
                                    />
                                </div>

                                {/* Stock */}
                                <div>
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Inventory Stock</label>
                                    <input
                                        type="number"
                                        className="w-full bg-slate-50 border-2 border-slate-200 p-3 rounded-none focus:border-blue-600 focus:outline-none font-bold text-slate-900 transition-all"
                                        value={data.stock}
                                        onChange={e => setData({ ...data, stock: e.target.value })}
                                    />
                                </div>

                                {/* Description */}
                                <div className="md:col-span-2">
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Technical Description</label>
                                    <textarea
                                        rows="4"
                                        className="w-full bg-slate-50 border-2 border-slate-200 p-3 rounded-none focus:border-blue-600 focus:outline-none font-bold text-slate-900 transition-all"
                                        value={data.description}
                                        onChange={e => setData({ ...data, description: e.target.value })}
                                    />
                                </div>

                                {/* Image Section */}
                                <div className="md:col-span-2 border-t-2 border-slate-100 pt-6">
                                    <div className="flex items-start gap-6">
                                        {product.image_url && (
                                            <div className="shrink-0">
                                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Current Asset</p>
                                                <div className="border-[3px] border-slate-900 p-1 bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)]">
                                                    <img
                                                        src={`/storage/${product.image_url}`}
                                                        alt={product.name}
                                                        className="w-24 h-24 object-cover"
                                                    />
                                                </div>
                                            </div>
                                        )}
                                        <div className="flex-1">
                                            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Upload New Asset Image</label>
                                            <input
                                                type="file"
                                                className="w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-none file:border-0 file:text-[10px] file:font-black file:uppercase file:bg-slate-900 file:text-white hover:file:bg-blue-600 transition-all"
                                                onChange={e => setData({ ...data, image: e.target.files[0] })}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className="pt-6">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full bg-slate-900 text-white py-4 rounded-none font-black uppercase tracking-[0.2em] text-sm hover:bg-blue-600 transition-all shadow-[6px_6px_0px_0px_rgba(37,99,235,1)] disabled:bg-slate-300 active:shadow-none active:translate-y-1"
                                >
                                    {processing ? 'Processing Record...' : 'Finalize & Update Product'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}