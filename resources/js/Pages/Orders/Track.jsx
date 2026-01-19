import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from '@/bootstrap';
import AppLayout from '@/Layouts/AppLayout';

export default function Track() {
    const { tracking } = useParams();
    const [order, setOrder] = useState(null);
    const [downloading, setDownloading] = useState(false);

    // ✅ SHARP BOLD STATUS ACCENTS
    const statusColor = {
        processing: 'border-l-4 border-l-yellow-500 bg-yellow-50 text-yellow-900',
        shipped: 'border-l-4 border-l-blue-600 bg-blue-50 text-blue-900',
        delivered: 'border-l-4 border-l-green-600 bg-green-50 text-green-900',
    };

    useEffect(() => {
        axios.get(`/track/${tracking}`).then(res => {
            setOrder(res.data.data.order);
        });
    }, [tracking]);

    function downloadInvoice() {
        if (!order) return;
        setDownloading(true);
        axios
            .get(`/orders/guest/${order.tracking_code}/invoice`)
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
                    <p className="font-black uppercase tracking-[0.3em] text-slate-400 animate-pulse">Syncing with Logistics Server...</p>
                </div>
            </AppLayout>
        );
    }

    return (
        <AppLayout>
            <div className="min-h-screen bg-gradient-to-br from-slate-100 to-zinc-200 py-12 px-6">
                <div className="max-w-4xl mx-auto">
                    
                    {/* ✅ HEADER SECTION */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 border-b-4 border-slate-900 pb-8">
                        <div>
                            <span className="text-blue-600 font-black text-xs uppercase tracking-[0.4em] mb-2 block">
                                Guest Tracking Manifest
                            </span>
                            <h1 className="text-5xl font-black text-slate-900 uppercase tracking-tighter leading-none">
                                Order <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-600">#{order.id}</span>
                            </h1>
                        </div>
                        
                        <div className={`px-6 py-2 text-xs font-black uppercase tracking-[0.2em] shadow-[4px_4px_0px_0px_rgba(15,23,42,0.1)] ${statusColor[order.status] ?? 'bg-gray-100 text-gray-800'}`}>
                            {order.status ? order.status : 'PROCESSING'}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        
                        {/* LEFT: Order Items Manifest */}
                        <div className="md:col-span-2 space-y-8">
                            <div className="bg-white border-[3px] border-slate-900 rounded-none overflow-hidden shadow-[8px_8px_0px_0px_rgba(15,23,42,0.05)]">
                                <div className="bg-slate-900 p-4 border-b-[3px] border-slate-900">
                                    <h2 className="text-white text-[10px] font-black uppercase tracking-widest">Security Log: Ordered Items</h2>
                                </div>
                                <div className="divide-y-2 divide-slate-100">
                                    {order.items.map(item => (
                                        <div key={item.id} className="p-6 flex justify-between items-center hover:bg-slate-50 transition-colors">
                                            <div>
                                                <p className="font-black text-slate-900 uppercase tracking-tight text-lg">{item.product.name}</p>
                                                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1">
                                                    Qty: {item.qty} <span className="mx-2">/</span> Ref: UUID-{item.id}
                                                </p>
                                            </div>
                                            <p className="font-black text-slate-900 tabular-nums text-xl">₹{item.price * item.qty}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* RIGHT: Status & Summary Details */}
                        <div className="space-y-6">
                            {/* Summary Card */}
                            <div className="bg-white border-[3px] border-slate-900 p-8 shadow-[8px_8px_0px_0px_rgba(15,23,42,0.05)]">
                                <div className="mb-6 pb-4 border-b border-slate-100">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Tracking Manifest</p>
                                    <p className="font-black text-slate-900 uppercase tracking-tighter text-sm break-all font-mono">{order.tracking_code}</p>
                                </div>

                                <div className="mb-6 pb-4 border-b border-slate-100">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Payment Audit</p>
                                    <div className="flex items-center justify-between">
                                        <span className="text-[10px] font-bold uppercase text-slate-500">{order.payment_method ?? 'DECRYPTING'}</span>
                                        <span className={`text-[10px] font-black uppercase px-2 py-0.5 ${order.payment_status === 'paid' ? 'text-emerald-600 bg-emerald-50' : 'text-rose-600 bg-rose-50'}`}>
                                            {order.payment_status || 'PENDING'}
                                        </span>
                                    </div>
                                </div>

                                <div className="mb-10">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Gross Valuation</p>
                                    <p className="text-4xl font-black text-blue-600 tracking-tighter italic tabular-nums">₹{order.total_price}</p>
                                </div>

                                {/* Download Button */}
                                <button
                                    onClick={downloadInvoice}
                                    disabled={downloading}
                                    className={`w-full py-4 px-6 rounded-none font-black uppercase text-xs tracking-[0.2em] transition-all 
                                        ${downloading 
                                            ? 'bg-slate-200 text-slate-400 cursor-not-allowed border-2 border-slate-200' 
                                            : 'bg-slate-900 text-white hover:bg-blue-600 shadow-[6px_6px_0px_0px_rgba(37,99,235,1)] active:shadow-none active:translate-y-1'
                                        }`}
                                >
                                    {downloading ? 'Decrypting PDF...' : 'Download Invoice'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}