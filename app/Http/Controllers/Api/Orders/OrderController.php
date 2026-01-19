<?php

namespace App\Http\Controllers\Api\Orders;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\User;
use App\Notifications\NewOrderAdminNotification;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use Stripe\Stripe;
use Stripe\PaymentIntent;

class OrderController extends Controller
{
    /**
     * Store a new order (USER + GUEST)
     */
    public function store(Request $request)
    {
      
        $data = $request->validate([
            'name'    => 'required|string',
            'address' => 'required|string',
            'city'    => 'required|string',
            'phone'   => 'required|string',
            'cart'    => 'required|array|min:1',
        ]);

        // ✅ Calculate total (UNCHANGED)
        $total = collect($data['cart'])
            ->sum(fn ($item) => $item['price'] * $item['qty']);

        // ✅ Guest-safe order creation (UNCHANGED)
        $order = Order::create([
            'user_id'       => Auth::id(), // NULL for guest
            'name'          => $data['name'],
            'address'       => $data['address'],
            'city'          => $data['city'],
            'phone'         => $data['phone'],
            'total_price'   => $total,
            'status'        => 'processing',
            'tracking_code' => 'TRK-' . strtoupper(Str::random(10)),
        ]);

        // ✅ Order items + stock reduce (UNCHANGED)
        foreach ($data['cart'] as $item) {
            OrderItem::create([
                'order_id'   => $order->id,
                'product_id' => $item['id'],
                'qty'        => $item['qty'],
                'price'      => $item['price'],
            ]);

            Product::where('id', $item['id'])
                ->decrement('stock', $item['qty']);
        }

        /*
        |--------------------------------------------------------------------------
        | ✅ PAYMENT UPDATE (UNCHANGED)
        |--------------------------------------------------------------------------
        */
        if ($request->filled('payment_intent_id')) {
            $order->update([
                'payment_intent_id' => $request->payment_intent_id,
                'payment_method'    => 'stripe',
                'payment_status'    => 'paid',
            ]);

            $order->refresh();
        }

        /*
        |--------------------------------------------------------------------------
        | 🔔 NOTIFICATIONS (UNCHANGED)
        |--------------------------------------------------------------------------
        */

        // ✅ Notify ADMINS always
        $admins = User::where('role', 'admin')->get();
        foreach ($admins as $admin) {
            $admin->notify(
                new NewOrderAdminNotification($order)
            );
        }

        // ✅ API RESPONSE (REPLACES REDIRECT)
        return response()->json([
            'success' => true,
            'message' => 'Order placed successfully',
            'data' => [
                'order_id'      => $order->id,
                'tracking_code' => $order->tracking_code,
                'status'        => $order->status,
                'total_price'   => $order->total_price,
            ],

            'redirect_url' => url("/track/{$order->tracking_code}"),    

        ], 201);
    }

    /**
     * Create Stripe Payment Intent (TEST MODE)
     */
    // public function createPaymentIntent(Request $request)
    // {
    //     $request->validate([
    //         'amount' => 'required|numeric|min:1',
    //     ]);

    //     Stripe::setApiKey(config('services.stripe.secret'));

    //     $intent = PaymentIntent::create([
    //         'amount'   => $request->amount * 100, // ₹ → paise
    //         'currency' => 'inr',
    //         'automatic_payment_methods' => [
    //             'enabled' => true,
    //         ],
    //     ]);

    //     return response()->json([
    //         'clientSecret' => $intent->client_secret,
    //     ]);
    // }
}
