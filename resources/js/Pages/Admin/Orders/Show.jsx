import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from '@/bootstrap';
import AppLayout from '@/Layouts/AppLayout';

export default function AdminOrderShow() {
    const { orderId } = useParams();
    const [order, setOrder] = useState(null);
    const [processing, setProcessing] = useState(false);

    useEffect(() => {
        axios.get(`/admin/orders/${orderId}`).then(res => {
            setOrder(res.data.data.order);
        });
    }, [orderId]);

    function updateStatus(status) {
        setProcessing(true);
        axios
            .patch(`/admin/orders/${orderId}`, { status })
            .then(res =>
                setOrder(prev => ({
                    ...prev,
                    status: res.data.data.status,
                }))
            )
            .finally(() => setProcessing(false));
    }

    if (!order) {
        return (
            <AppLayout>
                <div className="flex items-center justify-center min-h-screen bg-slate-50">
                    <p className="font-black uppercase tracking-widest text-slate-400 animate-pulse">Accessing Order Secure Vault...</p>
                </div>
            </AppLayout>
        );
    }

    // ✅ STATUS COLOR LOGIC (Industrial Style)
    const getStatusStyle = (status) => {
        switch (status) {
            case 'processing': return 'bg-yellow-500 text-white';
            case 'shipped': return 'bg-blue-600 text-white';
            case 'delivered': return 'bg-emerald-600 text-white';
            default: return 'bg-slate-900 text-white';
        }
    };

    return (
        <AppLayout>
            <div className="min-h-screen bg-gradient-to-br from-slate-100 to-zinc-200 flex items-center justify-center p-6 py-12">
                <div className="w-full max-w-3xl bg-white border-[3px] border-slate-900 rounded-none shadow-[15px_15px_0px_0px_rgba(15,23,42,0.1)] overflow-hidden">
                    
                    {/* ✅ HEADER SECTION */}
                    <div className="bg-slate-900 p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 border-b-[3px] border-slate-900">
                        <div>
                            <span className="text-blue-400 font-black text-[10px] uppercase tracking-[0.4em] mb-1 block">
                                Order Control Interface
                            </span>
                            <h1 className="text-3xl font-black text-white uppercase tracking-tighter leading-none">
                                Manage Order <span className="text-blue-400">#{order.id}</span>
                            </h1>
                        </div>

                        <Link
                            to="/admin/dashboard"
                            className="inline-flex items-center justify-center bg-white text-slate-950 px-6 py-2 rounded-none font-black uppercase tracking-widest text-[10px] hover:bg-blue-500 hover:text-white transition-all shadow-[4px_4px_0px_0px_rgba(59,130,246,0.5)] active:shadow-none active:translate-y-1"
                        >
                            ← Dashboard
                        </Link>
                    </div>

                    <div className="p-8">
                        {/* ✅ ORDER INFO GRID */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                            {/* Payment Status Card */}
                            <div className="border-2 border-slate-100 p-5 rounded-none bg-slate-50/50">
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Finance Status</p>
                                <div className="flex items-center gap-3">
                                    <div className="h-2 w-2 bg-emerald-500 rounded-full animate-ping"></div>
                                    <span className="text-lg font-black text-slate-900 uppercase italic tracking-tight">
                                        {order.payment_status}
                                    </span>
                                </div>
                            </div>

                            {/* Current Order Status Card */}
                            <div className="border-2 border-slate-100 p-5 rounded-none bg-slate-50/50">
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Logistics Stage</p>
                                <span className={`inline-block px-4 py-1 text-xs font-black uppercase tracking-widest ${getStatusStyle(order.status)}`}>
                                    {order.status}
                                </span>
                            </div>
                        </div>

                        {/* ✅ ACTION DIVIDER */}
                        <div className="relative mb-10">
                            <div className="absolute inset-0 flex items-center"><div className="w-full border-t-2 border-slate-100"></div></div>
                            <div className="relative flex justify-center">
                                <span className="bg-white px-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Update Manifest Status</span>
                            </div>
                        </div>

                        {/* ✅ STATUS ACTION BUTTONS */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                            {['processing', 'shipped', 'delivered'].map(s => (
                                <button
                                    key={s}
                                    onClick={() => updateStatus(s)}
                                    disabled={processing || order.status === s}
                                    className={`relative group p-4 rounded-none font-black uppercase tracking-widest text-xs transition-all border-2 
                                        ${order.status === s
                                            ? 'bg-slate-100 text-slate-300 border-slate-100 cursor-not-allowed italic'
                                            : 'bg-white text-slate-900 border-slate-900 hover:bg-slate-900 hover:text-white shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] active:shadow-none active:translate-x-1 active:translate-y-1'
                                        }
                                    `}
                                >
                                    {processing && order.status !== s ? '...' : s}
                                    {order.status === s && (
                                        <span className="absolute -top-2 -right-2 bg-blue-600 text-white p-1 text-[8px]">ACTIVE</span>
                                    )}
                                </button>
                            ))}
                        </div>

                        <p className="mt-12 text-center text-[9px] font-bold text-slate-400 uppercase tracking-[0.2em]">
                            🛡️ Unauthorized status changes are logged by system protocol
                        </p>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}