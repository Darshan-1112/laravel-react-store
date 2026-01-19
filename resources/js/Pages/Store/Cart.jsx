import { useCart } from '@/Context/CartContext';
import { Link } from 'react-router-dom';

export default function Cart() {
    const {
        cart,
        removeFromCart,
        increaseQty,
        decreaseQty,
    } = useCart();

    const total = cart.reduce(
        (sum, item) => sum + Number(item.price) * item.qty,
        0
    );

    /* 🛒 SHARP EMPTY CART UI */
    if (cart.length === 0) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
                <div className="bg-white border-[3px] border-slate-900 p-12 text-center max-w-md w-full shadow-[12px_12px_0px_0px_rgba(15,23,42,0.1)]">
                    <div className="mb-6 flex justify-center">
                        <div className="w-20 h-20 bg-slate-100 border-2 border-slate-900 flex items-center justify-center text-3xl">🛒</div>
                    </div>
                    <h2 className="text-4xl font-black mb-3 text-slate-900 uppercase tracking-tighter">
                        Your Cart is Empty
                    </h2>
                    <p className="text-slate-500 mb-8 font-medium uppercase text-xs tracking-widest">
                        Looks like you haven’t added any assets yet.
                    </p>
                    <Link
                        to="/"
                        className="inline-flex items-center justify-center bg-blue-600 text-white px-8 py-4 rounded-none font-black uppercase tracking-widest text-xs hover:bg-slate-900 transition-all shadow-[6_6px_0px_0px_rgba(37,99,235,1)] active:shadow-none"
                    >
                        Continue Shopping →
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-100 to-zinc-200 py-12">
            <div className="max-w-5xl mx-auto px-4">
                
                {/* ✅ SHARP HEADER SECTION */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 border-b-4 border-slate-900 pb-8">
                    <div>
                        <span className="text-blue-600 font-black text-xs uppercase tracking-[0.4em] mb-2 block">
                            Order Preparation
                        </span>
                        <h1 className="text-5xl font-black text-slate-900 uppercase tracking-tighter leading-none">
                            Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-600">Cart</span>
                        </h1>
                        <p className="text-slate-500 mt-3 font-bold uppercase text-xs tracking-wider">
                            Review your selected items before final checkout
                        </p>
                    </div>
                    <div className="text-[10px] font-black uppercase bg-slate-900 text-white px-3 py-1 tracking-widest">
                        Total Items: {cart.length}
                    </div>
                </div>

                {/* ✅ CART ITEMS (SHARP & EFFECTIVE) */}
                <div className="space-y-6">
                    {cart.map(item => (
                        <div
                            key={item.id}
                            className="bg-white border-[3px] border-slate-900 rounded-none p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 shadow-[8px_8px_0px_0px_rgba(15,23,42,0.05)] hover:shadow-[8px_8px_0px_0px_rgba(37,99,235,0.1)] transition-all group"
                        >
                            {/* Product Info */}
                            <div className="flex items-center gap-6">
                                <div className="w-16 h-16 bg-slate-100 border-2 border-slate-900 flex items-center justify-center text-[10px] font-black text-slate-400 uppercase group-hover:bg-blue-50 transition-colors">
                                    Asset
                                </div>
                                <div>
                                    <h3 className="text-xl font-black text-slate-900 uppercase tracking-tighter leading-tight">
                                        {item.name}
                                    </h3>
                                    <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mt-1">
                                        Unit Price: ₹{item.price}
                                    </p>
                                </div>
                            </div>

                            {/* Quantity Controls (Sharp Buttons) */}
                            <div className="flex items-center gap-4 border-2 border-slate-900 bg-slate-50 p-1">
                                <button
                                    onClick={() => decreaseQty(item.id)}
                                    className="w-10 h-10 bg-white border border-slate-900 flex items-center justify-center font-black text-lg hover:bg-slate-900 hover:text-white transition-colors"
                                >
                                    −
                                </button>

                                <span className="min-w-[40px] text-center font-black text-slate-900 tabular-nums">
                                    {item.qty}
                                </span>

                                <button
                                    onClick={() => increaseQty(item)}
                                    className="w-10 h-10 bg-white border border-slate-900 flex items-center justify-center font-black text-lg hover:bg-slate-900 hover:text-white transition-colors"
                                >
                                    +
                                </button>
                            </div>

                            {/* Item Total + Remove */}
                            <div className="flex items-center justify-between sm:justify-end gap-10">
                                <div className="text-right">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                                        Subtotal
                                    </p>
                                    <p className="text-xl font-black text-slate-900 tabular-nums">
                                        ₹{Number(item.price) * item.qty}
                                    </p>
                                </div>

                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="bg-rose-50 text-rose-600 border border-rose-200 px-3 py-1 text-[10px] font-black uppercase tracking-widest hover:bg-rose-600 hover:text-white transition-all"
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* ✅ CART SUMMARY (TOTALS SECTION) */}
                <div className="bg-slate-900 text-white rounded-none p-8 mt-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-8 shadow-[12px_12px_0px_0px_rgba(37,99,235,0.2)]">
                    <div>
                        <p className="text-blue-400 text-[10px] font-black uppercase tracking-[0.3em] mb-2">
                            Total Evaluation
                        </p>
                        <p className="text-5xl font-black tracking-tighter tabular-nums">
                            ₹{total}
                        </p>
                    </div>

                    <Link
                        to="/checkout"
                        className="inline-flex items-center justify-center bg-white text-slate-900 px-12 py-5 rounded-none font-black text-lg uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all transform active:scale-95"
                    >
                        Checkout Order →
                    </Link>
                </div>

                <div className="mt-8 text-center">
                    <Link to="/" className="text-[10px] font-black text-slate-500 uppercase tracking-widest hover:text-blue-600 transition-colors">
                        ← Add more items to your manifest
                    </Link>
                </div>
            </div>
        </div>
    );
}