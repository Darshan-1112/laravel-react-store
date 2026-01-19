<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\Order;
use Inertia\Inertia;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class OrderAdminController extends Controller
{
    /**
     * Admin Dashboard
     */
    public function dashboard()
    {
        return response()->json([
            'success' => true,
            'data' => [
                'stats' => [
                    'total'      => Order::count(),
                    'processing' => Order::where('status', 'processing')->count(),
                    'shipped'    => Order::where('status', 'shipped')->count(),
                    'delivered'  => Order::where('status', 'delivered')->count(),
                ],
            ],
        ]);
    }


    /**
     * Orders List (with status filter)
     */
    public function index(Request $request)
    {
        $query = Order::query();

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        $orders = $query->latest()->get();

        return response()->json([
            'success' => true,
            'data' => [
                'orders'  => $orders,
                'filters' => $request->only('status'),
            ]
        ]);
    }
    /**
     * Show Single Order
     */
    public function show(Order $order)
    {
        $order->load('items.product');

        return response()->json([
            'success' => true,
            'data' => [
                'order' => $order
            ]
        ]);
    }


    /**
     * Update Order Status
     */
    public function update(Request $request, Order $order)
    {
        $request->validate([
            'status' => 'required|in:processing,shipped,delivered',
        ]);

        $order->update([
            'status' => $request->status,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Order updated successfully',
            'data' => [
                'order_id' => $order->id,
                'status'   => $order->status,
            ]
        ]);
    }

}
