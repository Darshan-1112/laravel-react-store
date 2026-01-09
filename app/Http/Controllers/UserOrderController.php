<?php

namespace App\Http\Controllers;
use App\Models\Order;
use Inertia\Inertia;

use Illuminate\Http\Request;

class UserOrderController extends Controller
{
    /**
     * Function index.
     */
    public function index()
    {
        $orders = Order::where('user_id', auth()->id())
            ->latest()
            ->get();

        return Inertia::render('Orders/Index', [
            'orders' => $orders
        ]);
    }

    /**
     * Function show.
     *
     * @param Order $order Description for $order.
     */
    // public function show(Order $order)
    // {
    //     // 🔒 Ensure user owns the order
    //     if ($order->user_id !== auth()->id()) {
    //         abort(403);
    //     }

    //     $order->load('items.product');

    //     return Inertia::render('Orders/Show', [
    //         'order' => $order,
    //     ]);
    // }
    public function show(Order $order)
{
    $order->load('items.product');

    return Inertia::render('Orders/Show', [
        'order' => $order->fresh(),
    ]);
}


    /**
     * Function track.
     *
     * @param string $tracking Description for $tracking.
     */
    public function track(string $tracking)
    {
        $order = Order::where('tracking_code', $tracking)
            ->with('items.product')
            ->firstOrFail();

        return Inertia::render('Orders/Show', [
            'order' => $order,
            'isGuest' => true,
        ]);
    }

}
