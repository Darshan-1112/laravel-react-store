import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from '@/bootstrap';
import AppLayout from '@/Layouts/AppLayout';

export default function OrderShow() {
    const { id } = useParams();
    const [order, setOrder] = useState(null);
    const [downloading, setDownloading] = useState(false);

    // ✅ SHARP BOLD BADGES
    const badge = {
        processing: 'border-l-4 border-l-yellow-500 bg-yellow-50 text-yellow-900',
        shipped: 'border-l-4 border-l-blue-600 bg-blue-50 text-blue-900',
        delivered: 'border-l-4 border-l-green-600 bg-green-50 text-green-900',
    };

    useEffect(() => {
        axios.get(`/orders/${id}`).then(res => {
            setOrder(res.data.data.order ?? null);
        });
    }, [id]);

    function downloadInvoice() {
        if (!order) return;
        setDownloading(true);
        axios
            .get(`/orders/${order.id}/invoice`)
            .then(res => {
                if (res.data?.invoice_url) {
                    window.open(res.data.invoice_url, '_blank');
                }
            })
            .finally(() => {
                setDownloading(false);
            });
    }

    if (!order) {
        return (
            <AppLayout>
                <div className="flex items-center justify-center min-h-screen bg-slate-50">
                    <p className="font-black uppercase tracking-widest text-slate-400 animate-pulse">Fetching Order Data...</p>
                </div>
            </AppLayout>
        );
    }

    const items = Array.isArray(order.items) ? order.items : [];

    return (
        <AppLayout>
            <div className="min-h-screen bg-gradient-to-br from-slate-100 to-zinc-200 px-6 py-12">
                <div className="max-w-5xl mx-auto">
                    
                    {/* ✅ HEADER SECTION */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 border-b-4 border-slate-900 pb-8">
                        <div>
                            <span className="text-blue-600 font-black text-xs uppercase tracking-[0.4em] mb-2 block">
                                Transaction Summary
                            </span>
                            <h1 className="text-5xl font-black text-slate-900 uppercase tracking-tighter leading-none">
                                Order <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-600">#{order.id}</span>
                            </h1>
                        </div>
                        
                        <div className={`px-5 py-2 text-xs font-black uppercase tracking-[0.2em] shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] ${badge[order.status] ?? 'bg-gray-100 text-gray-800'}`}>
                            {order.status?.toUpperCase() ?? 'PROCESSING'}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        
                        {/* LEFT: Order Items (Spans 2 columns) */}
                        <div className="lg:col-span-2 space-y-6">
                            <div className="bg-white border-[3px] border-slate-900 rounded-none overflow-hidden shadow-[8px_8px_0px_0px_rgba(15,23,42,0.05)]">
                                <div className="bg-slate-900 p-4">
                                    <h2 className="text-white text-xs font-black uppercase tracking-widest">Ordered Items</h2>
                                </div>
                                <div className="divide-y divide-slate-100">
                                    {items.length === 0 ? (
                                        <p className="p-10 text-center text-slate-400 uppercase font-bold text-xs">No items detected in manifest</p>
                                    ) : (
                                        items.map(item => (
                                            <div key={item.id} className="p-5 flex justify-between items-center hover:bg-slate-50 transition-colors">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 bg-slate-100 border border-slate-200 flex items-center justify-center text-[10px] font-black text-slate-400">IMG</div>
                                                    <div>
                                                        <p className="font-black text-slate-900 uppercase tracking-tight">{item.product?.name}</p>
                                                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1">Quantity: {item.qty} / Unit Price: ₹{item.price}</p>
                                                    </div>
                                                </div>
                                                <p className="font-black text-slate-900 tabular-nums text-lg">₹{item.price * item.qty}</p>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* RIGHT: Totals & Actions */}
                        <div className="space-y-6">
                            {/* Summary Card */}
                            <div className="bg-white border-[3px] border-slate-900 p-6 shadow-[8px_8px_0px_0px_rgba(15,23,42,0.05)]">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 border-b border-slate-100 pb-2">Tracking Information</p>
                                <p className="font-black text-slate-900 uppercase tracking-tighter text-lg mb-6 truncate">{order.tracking_code || "Awaiting Assignment"}</p>
                                
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Final Valuation</p>
                                <p className="text-4xl font-black text-blue-600 tracking-tighter mb-8 italic">₹{order.total_price}</p>

                                {/* Action Buttons */}
                                <div className="space-y-4">
                                    <button
                                        onClick={downloadInvoice}
                                        disabled={downloading}
                                        className={`w-full py-4 px-6 font-black uppercase text-xs tracking-widest transition-all
                                            ${downloading 
                                                ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                                                : 'bg-slate-900 text-white hover:bg-blue-600 shadow-[4px_4px_0px_0px_rgba(37,99,235,1)] active:shadow-none'
                                            }`}
                                    >
                                        {downloading ? 'Decrypting...' : 'Download Invoice'}
                                    </button>

                                    <Link
                                        to="/orders"
                                        className="block w-full text-center py-4 px-6 bg-white border-2 border-slate-900 text-slate-900 font-black uppercase text-xs tracking-widest hover:bg-slate-900 hover:text-white transition-all"
                                    >
                                        Back to History
                                    </Link>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </AppLayout>
    );
}