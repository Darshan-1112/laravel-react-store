import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from '@/bootstrap';
import AppLayout from '@/Layouts/AppLayout';

export default function AdminDashboard() {
    const [stats, setStats] = useState({
        total: 0,
        processing: 0,
        shipped: 0,
        delivered: 0,
    });

    useEffect(() => {
        axios.get('/admin/dashboard').then(res => {
            setStats(res.data.data.stats);
        });
    }, []);

    return (
        <AppLayout>
            {/* Background matches the Admin Theme */}
            <div className="min-h-screen bg-gradient-to-br from-slate-100 to-zinc-200 py-12 px-6">
                <div className="max-w-7xl mx-auto">

                    {/* ✅ HEADER: Matching the sharp industrial style */}
                    <div className="mb-14 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 border-b-4 border-slate-900 pb-8">
                        <div>
                            <span className="text-blue-600 font-black text-xs uppercase tracking-[0.4em] mb-2 block">
                                Administrative Suite
                            </span>
                            <h1 className="text-5xl font-black text-slate-900 uppercase tracking-tighter leading-none">
                                System <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-600">Overview</span>
                            </h1>
                            <p className="text-slate-500 mt-3 font-bold uppercase text-xs tracking-wider">
                                Real-time store activity & performance metrics
                            </p>
                        </div>

                        {/* BACK TO STORE: Sharp Button */}
                        <Link
                            to="/"
                            className="inline-flex items-center justify-center bg-white text-slate-900 border-2 border-slate-900 px-8 py-3 rounded-none font-black uppercase tracking-widest text-xs hover:bg-slate-900 hover:text-white transition-all shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
                        >
                            ← Return to Storefront
                        </Link>
                    </div>

                    {/* ✅ STATS: Redesigned with sharp edges and unique status colors */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">

                        {/* TOTAL: Deep Midnight */}
                        <div className="bg-white border-2 border-slate-900 rounded-none p-6 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)]">
                            <p className="text-slate-400 mb-2 font-black uppercase tracking-widest text-[10px]">
                                Total Volume
                            </p>
                            <h2 className="text-5xl font-black text-slate-900 tabular-nums">
                                {stats.total}
                            </h2>
                            <div className="mt-4 h-1 w-12 bg-slate-900"></div>
                        </div>

                        {/* PROCESSING: Industrial Amber */}
                        <div className="bg-white border-2 border-slate-900 rounded-none p-6 shadow-[8px_8px_0px_0px_rgba(245,158,11,1)]">
                            <p className="text-amber-600 mb-2 font-black uppercase tracking-widest text-[10px]">
                                In Processing
                            </p>
                            <h2 className="text-5xl font-black text-slate-900 tabular-nums">
                                {stats.processing}
                            </h2>
                            <div className="mt-4 h-1 w-12 bg-amber-500"></div>
                        </div>

                        {/* SHIPPED: Electric Blue */}
                        <div className="bg-white border-2 border-slate-900 rounded-none p-6 shadow-[8px_8px_0px_0px_rgba(37,99,235,1)]">
                            <p className="text-blue-600 mb-2 font-black uppercase tracking-widest text-[10px]">
                                Out for Transit
                            </p>
                            <h2 className="text-5xl font-black text-slate-900 tabular-nums">
                                {stats.shipped}
                            </h2>
                            <div className="mt-4 h-1 w-12 bg-blue-600"></div>
                        </div>

                        {/* DELIVERED: Emerald Sharp */}
                        <div className="bg-white border-2 border-slate-900 rounded-none p-6 shadow-[8px_8px_0px_0px_rgba(16,185,129,1)]">
                            <p className="text-emerald-600 mb-2 font-black uppercase tracking-widest text-[10px]">
                                Success Delivery
                            </p>
                            <h2 className="text-5xl font-black text-slate-900 tabular-nums">
                                {stats.delivered}
                            </h2>
                            <div className="mt-4 h-1 w-12 bg-emerald-500"></div>
                        </div>
                    </div>

                    {/* ✅ ACTION COMMANDS: Matching the Global UI */}
                    <div className="flex flex-wrap gap-8">
                        <Link
                            to="/admin/products"
                            className="flex-1 min-w-[280px] bg-blue-600 text-white px-10 py-6 rounded-none font-black text-xl uppercase tracking-[0.2em] transition-all hover:bg-slate-900 shadow-[10px_10px_0px_0px_rgba(15,23,42,0.1)] hover:shadow-[10px_10px_0px_0px_rgba(37,99,235,0.3)] text-center group"
                        >
                            <span className="group-hover:mr-4 transition-all inline-block">Manage Inventory</span>
                            <span className="inline-block group-hover:translate-x-2 transition-transform">→</span>
                        </Link>

                        <Link
                            to="/admin/orders"
                            className="flex-1 min-w-[280px] bg-slate-900 text-white px-10 py-6 rounded-none font-black text-xl uppercase tracking-[0.2em] transition-all hover:bg-blue-600 shadow-[10px_10px_0px_0px_rgba(15,23,42,0.1)] hover:shadow-[10px_10px_0px_0px_rgba(15,23,42,0.3)] text-center group"
                        >
                            <span className="group-hover:mr-4 transition-all inline-block">Order Control</span>
                            <span className="inline-block group-hover:translate-x-2 transition-transform">→</span>
                        </Link>
                    </div>

                </div>
            </div>
        </AppLayout>
    );
}