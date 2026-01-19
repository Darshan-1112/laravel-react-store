import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from '@/bootstrap';
import AppLayout from '@/Layouts/AppLayout';

export default function Index() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        axios.get('/admin/products').then(res => {
            const data = res.data.data;
            setProducts(
                Array.isArray(data)
                    ? data
                    : data.products ?? []
            );
        });
    }, []);

    function deleteProduct(id) {
        if (confirm('Are you sure you want to delete this product?')) {
            axios.delete(`/admin/products/${id}`).then(() => {
                setProducts(prev =>
                    prev.filter(product => product.id !== id)
                );
            });
        }
    }

    return (
        <AppLayout>
            {/* Unique Background: Slate-to-Zinc gradient */}
            <div className="min-h-screen bg-gradient-to-br from-slate-100 to-zinc-200 px-6 py-10">
                <div className="max-w-7xl mx-auto">
                    
                    {/* ✅ HEADER: Industrial Style with Midnight Accents */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b-4 border-slate-900 pb-6">
                        <div>
                            <span className="text-blue-600 font-black text-xs uppercase tracking-[0.4em] mb-2 block">
                                Management Portal
                            </span>
                            <h1 className="text-5xl font-black text-slate-900 uppercase tracking-tighter">
                                Global <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-600">Inventory</span>
                            </h1>
                        </div>

                        <div className="flex gap-4">
                            <Link
                                to="/admin/dashboard"
                                className="inline-flex items-center bg-white text-slate-900 px-6 py-3 rounded-none font-black uppercase tracking-widest text-[10px] hover:bg-slate-900 hover:text-white transition-all border-2 border-slate-900"
                            >
                                ← System Dashboard
                            </Link>

                            <Link
                                to="/admin/products/create"
                                className="inline-flex items-center bg-slate-900 text-white px-8 py-3 rounded-none font-black uppercase tracking-widest text-[10px] hover:bg-blue-700 transition-all shadow-[6px_6px_0px_0px_rgba(37,99,235,1)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
                            >
                                + Add New Asset
                            </Link>
                        </div>
                    </div>

                    {/* ✅ TABLE CONTAINER: Unique Midnight & Indigo Framing */}
                    <div className="bg-white border-[3px] border-slate-900 rounded-none overflow-hidden shadow-[12px_12px_0px_0px_rgba(15,23,42,0.1)]">
                        <table className="w-full text-sm border-collapse">
                            <thead>
                                <tr className="bg-slate-900 text-white">
                                    <th className="p-5 text-left uppercase tracking-[0.2em] text-[9px] font-black border-r border-slate-700">Display</th>
                                    <th className="p-5 text-left uppercase tracking-[0.2em] text-[9px] font-black border-r border-slate-700">Information</th>
                                    <th className="p-5 text-left uppercase tracking-[0.2em] text-[9px] font-black border-r border-slate-700">Segment</th>
                                    <th className="p-5 text-left uppercase tracking-[0.2em] text-[9px] font-black border-r border-slate-700">Valuation</th>
                                    <th className="p-5 text-left uppercase tracking-[0.2em] text-[9px] font-black border-r border-slate-700">Availability</th>
                                    <th className="p-5 text-center uppercase tracking-[0.2em] text-[9px] font-black">Control</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y-[1px] divide-slate-200">
                                {products.length === 0 && (
                                    <tr>
                                        <td colSpan="6" className="text-center p-24 text-slate-400 font-black uppercase tracking-[0.4em] bg-slate-50 italic">
                                            Vault is empty / No records
                                        </td>
                                    </tr>
                                )}

                                {products.map(product => (
                                    <tr key={product.id} className="hover:bg-blue-50/50 transition-colors group">
                                        {/* Image: Sharp with Indigo Glow on Hover */}
                                        <td className="p-5 border-r border-slate-100">
                                            <div className="relative w-20 h-20 border-[3px] border-slate-900 bg-slate-200 overflow-hidden rounded-none transition-transform group-hover:scale-105">
                                                {product.image_url ? (
                                                    <img
                                                        src={`/storage/${product.image_url}`}
                                                        alt={product.name}
                                                        className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all"
                                                    />
                                                ) : (
                                                    <div className="flex items-center justify-center h-full text-[10px] font-black text-slate-400">VOID</div>
                                                )}
                                            </div>
                                        </td>

                                        {/* Name */}
                                        <td className="p-5 border-r border-slate-100">
                                            <p className="font-black text-slate-900 uppercase tracking-tighter text-lg leading-none mb-1">
                                                {product.name}
                                            </p>
                                            <span className="text-[9px] font-black text-blue-600 bg-blue-50 px-2 py-0.5 border border-blue-100 uppercase">
                                                Reference: {product.id}
                                            </span>
                                        </td>

                                        {/* Category */}
                                        <td className="p-5 border-r border-slate-100">
                                            <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
                                                <div className="w-2 h-2 bg-blue-500 rounded-none"></div>
                                                {product.category?.name || 'Standard'}
                                            </div>
                                        </td>

                                        {/* Price */}
                                        <td className="p-5 border-r border-slate-100">
                                            <span className="text-xl font-black text-slate-900 tabular-nums">
                                                ₹{product.price}
                                            </span>
                                        </td>

                                        {/* Stock with Unique Status Badge */}
                                        <td className="p-5 border-r border-slate-100">
                                            <div className={`inline-block px-4 py-2 border-2 rounded-none ${
                                                product.stock > 0 
                                                ? 'border-emerald-500 text-emerald-700 bg-emerald-50' 
                                                : 'border-rose-500 text-rose-700 bg-rose-50'
                                            }`}>
                                                <p className="text-[9px] font-black uppercase tracking-widest leading-none mb-1">
                                                    {product.stock > 0 ? 'Operational' : 'Depleted'}
                                                </p>
                                                <p className="text-xs font-bold leading-none">{product.stock} Units</p>
                                            </div>
                                        </td>

                                        {/* Actions: Matching the "Management" feel */}
                                        <td className="p-5">
                                            <div className="flex flex-col gap-2">
                                                <Link
                                                    to={`/admin/products/${product.id}/edit`}
                                                    className="w-full text-center bg-blue-600 text-white px-4 py-2 rounded-none text-[9px] font-black uppercase tracking-widest hover:bg-slate-900 transition-all shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] hover:shadow-none"
                                                >
                                                    Modify
                                                </Link>

                                                <button
                                                    onClick={() => deleteProduct(product.id)}
                                                    className="w-full text-center bg-white text-rose-600 border-2 border-rose-600 px-4 py-2 rounded-none text-[9px] font-black uppercase tracking-widest hover:bg-rose-600 hover:text-white transition-all shadow-[3px_3px_0px_0px_rgba(225,29,72,0.2)] hover:shadow-none"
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
        </AppLayout>
    );
}