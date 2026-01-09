import { useCart } from '@/Context/CartContext';
import { useForm } from '@inertiajs/react';
import { loadStripe } from '@stripe/stripe-js';
import {
    Elements,
    CardElement,
    useStripe,
    useElements
} from '@stripe/react-stripe-js';
import axios from 'axios';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_KEY);


/* -----------------------------------
   INTERNAL FORM (DO NOT EXPORT)
----------------------------------- */
function CheckoutForm() {
    const { cart, clearCart } = useCart();
    const stripe = useStripe();
    const elements = useElements();

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.qty,
        0
    );

    const { data, setData, post, processing } = useForm({
        name: '',
        address: '',
        city: '',
        phone: '',
        cart,
          payment_intent_id: '', // ✅ REQUIRED
    });

    async function submit(e) {
        e.preventDefault();

        if (!stripe || !elements) return;

        try {
            // 1️⃣ Create PaymentIntent
            const intentRes = await axios.post(
                route('stripe.intent'),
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
                return;
            }

            // 3️⃣ Payment success → save order

            
            
         if (result.paymentIntent.status === 'succeeded') {

    const res = await axios.post(route('checkout.store'), {
        ...data,
        payment_intent_id: result.paymentIntent.id,
    });

    clearCart();

    // ✅ Redirect (Laravel sends redirect URL)
    window.location.href = res.request.responseURL;
}

        } catch (error) {
            console.error(error);
            alert('Payment failed. Try again.');
        }
    }

    return (
        <form onSubmit={submit} className="space-y-4">

            <input
                placeholder="Full Name"
                className="w-full border p-2 rounded"
                onChange={e => setData('name', e.target.value)}
                required
            />

            <input
                placeholder="Address"
                className="w-full border p-2 rounded"
                onChange={e => setData('address', e.target.value)}
                required
            />

            <input
                placeholder="City"
                className="w-full border p-2 rounded"
                onChange={e => setData('city', e.target.value)}
                required
            />

            <input
                placeholder="Phone"
                className="w-full border p-2 rounded"
                onChange={e => setData('phone', e.target.value)}
                required
            />

            {/* Stripe Card */}
            <div className="border rounded p-3">
                <CardElement />
            </div>

            <button
                type="submit"
                disabled={!stripe || processing || cart.length === 0}
                className="bg-black text-white w-full py-3 rounded font-semibold hover:bg-gray-800 transition"
            >
                {processing
                    ? 'Processing Payment...'
                    : `Pay ₹${total} & Place Order`}
            </button>
        </form>
        
    );
}

/* -----------------------------------
   PAGE EXPORT
----------------------------------- */
export default function Checkout() {
    return (
        <Elements stripe={stripePromise}>
            <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
                <div className="bg-white rounded-xl shadow-md p-6 w-full max-w-xl">
                    <h1 className="text-2xl font-bold mb-4 text-center">
                        Secure Checkout
                    </h1>
                    <CheckoutForm />
                </div>
            </div>
        </Elements>
    );
}
