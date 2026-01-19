<?php

namespace App\Http\Controllers\Api\Orders;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;

class UserOrderController extends Controller
{
    /**
     * List logged-in user's orders.
     */
    public function index()
    {
        $orders = Order::where('user_id', auth()->id())
            ->latest()
            ->get();

        return response()->json([
            'success' => true,
            'data' => [
                'orders' => $orders,
            ],
        ]);
    }

    /**
     * Show a single order (USER).
     */
    // public function show(Order $order)
    // {
    //     $order->load('items.product');

    //     return response()->json([
    //         'success' => true,
    //         'data' => [
    //             'order' => $order->fresh(),
    //         ],
    //     ]);
    // }

    public function show(Order $order)
{
    if ($order->user_id !== auth()->id()) {
        abort(403, 'Unauthorized access to order');
    }

    $order->load('items.product');

    return response()->json([
        'success' => true,
        'data' => [
            'order' => $order,
        ],
    ]);
}


    /**
     * Track order by tracking code (GUEST).
     */
    public function track(string $tracking)
    {
        $order = Order::where('tracking_code', $tracking)
            ->with('items.product')
            ->firstOrFail();

        return response()->json([
            'success' => true,
            'data' => [
                'order'   => $order,
                'isGuest' => true,
            ],
        ]);
    }
}
