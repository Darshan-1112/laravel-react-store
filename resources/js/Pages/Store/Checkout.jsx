import { useState } from 'react';
import { useCart } from '@/Context/CartContext';
import axios from '@/bootstrap';
import { loadStripe } from '@stripe/stripe-js';
import {
    Elements,
    CardElement,
    useStripe,
    useElements,
} from '@stripe/react-stripe-js';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_KEY);

/* -----------------------------------
    INTERNAL FORM (STYLISH & SHARP)
----------------------------------- */
function CheckoutForm() {
    const { cart, clearCart } = useCart();
    const stripe = useStripe();
    const elements = useElements();

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.qty,
        0
    );

    const [data, setData] = useState({
        name: '',
        address: '',
        city: '',
        phone: '',
        payment_intent_id: '',
    });

    const [processing, setProcessing] = useState(false);

    async function submit(e) {
        e.preventDefault();
        if (!stripe || !elements) return;

        try {
            setProcessing(true);

            // 1️⃣ Create PaymentIntent
            const intentRes = await axios.post(
                '/stripe/payment-intent',
                { amount: total }
            );

            // 2️⃣ Confirm card payment
            const result = await stripe.confirmCardPayment(
                intentRes.data.clientSecret,
                {
                    payment_method: {
                        card: elements.getElement(CardElement),
                    },
                }
            );

            if (result.error) {
                alert(result.error.message);
                setProcessing(false);
                return;
            }

            // 3️⃣ Payment success → save order
            if (result.paymentIntent.status === 'succeeded') {
                const res = await axios.post('/checkout', {
                    ...data,
                    cart: cart, 
                    payment_intent_id: result.paymentIntent.id,
                });

                clearCart();
                window.location.href = res.data.redirect_url;
            }
        } catch (error) {
            console.error(error);
            alert('Payment failed. Try again.');
        } finally {
            setProcessing(false);
        }
    }

    return (
        <form onSubmit={submit} className="space-y-5">
            <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4">
                    <div>
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1 block">Recipient Name</label>
                        <input
                            placeholder="e.g. JOHN DOE"
                            className="w-full bg-slate-50 border-2 border-slate-900 p-3 rounded-none focus:outline-none focus:border-blue-600 font-bold uppercase placeholder:text-slate-300 text-sm transition-all"
                            onChange={(e) => setData({ ...data, name: e.target.value })}
                            required
                        />
                    </div>

                    <div>
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1 block">Shipping Address</label>
                        <input
                            placeholder="STREET, HOUSE NO."
                            className="w-full bg-slate-50 border-2 border-slate-900 p-3 rounded-none focus:outline-none focus:border-blue-600 font-bold uppercase placeholder:text-slate-300 text-sm transition-all"
                            onChange={(e) => setData({ ...data, address: e.target.value })}
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1 block">City</label>
                            <input
                                placeholder="CITY"
                                className="w-full bg-slate-50 border-2 border-slate-900 p-3 rounded-none focus:outline-none focus:border-blue-600 font-bold uppercase placeholder:text-slate-300 text-sm transition-all"
                                onChange={(e) => setData({ ...data, city: e.target.value })}
                                required
                            />
                        </div>
                        <div>
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1 block">Contact</label>
                            <input
                                placeholder="PHONE"
                                className="w-full bg-slate-50 border-2 border-slate-900 p-3 rounded-none focus:outline-none focus:border-blue-600 font-bold uppercase placeholder:text-slate-300 text-sm transition-all"
                                onChange={(e) => setData({ ...data, phone: e.target.value })}
                                required
                            />
                        </div>
                    </div>
                </div>

                {/* ✅ STRIPE CARD ELEMENT (CUSTOM STYLED) */}
                <div className="mt-6">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1 block">Secure Credit Card Data</label>
                    <div className="border-2 border-slate-900 p-4 bg-white rounded-none shadow-[4px_4px_0px_0px_rgba(37,99,235,0.1)]">
                        <CardElement 
                            options={{
                                style: {
                                    base: {
                                        fontSize: '14px',
                                        color: '#0f172a',
                                        fontFamily: 'Inter, sans-serif',
                                        '::placeholder': { color: '#cbd5e1' },
                                    },
                                },
                            }}
                        />
                    </div>
                </div>
            </div>

            <button
                type="submit"
                disabled={!stripe || processing || cart.length === 0}
                className={`group relative mt-8 w-full py-4 rounded-none font-black uppercase tracking-[0.2em] text-sm transition-all 
                    ${processing || !stripe 
                        ? 'bg-slate-200 text-slate-400 cursor-not-allowed border-2 border-slate-200' 
                        : 'bg-slate-900 text-white hover:bg-blue-600 shadow-[6px_6px_0px_0px_rgba(37,99,235,1)] active:shadow-none active:translate-y-1'
                    }`}
            >
                {processing ? 'Authorizing...' : `Confirm Transaction • ₹${total}`}
            </button>

            <p className="text-center text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-4">
                🔒 256-bit encrypted secure checkout
            </p>
        </form>
    );
}

/* -----------------------------------
    PAGE EXPORT
----------------------------------- */
export default function Checkout() {
    return (
        <Elements stripe={stripePromise}>
            <div className="min-h-screen bg-gradient-to-br from-slate-100 to-zinc-200 flex items-center justify-center p-6">
                <div className="bg-white border-[3px] border-slate-900 rounded-none p-10 w-full max-w-xl shadow-[15px_15px_0px_0px_rgba(15,23,42,0.1)]">
                    
                    <div className="text-center mb-8">
                        <span className="text-blue-600 font-black text-xs uppercase tracking-[0.4em] mb-2 block">
                            Secure Gateway
                        </span>
                        <h1 className="text-4xl font-black text-slate-900 uppercase tracking-tighter leading-none">
                            Final <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-600">Checkout</span>
                        </h1>
                        <div className="h-1 w-12 bg-slate-900 mx-auto mt-4"></div>
                    </div>

                    <CheckoutForm />
                </div>
            </div>
        </Elements>
    );
}