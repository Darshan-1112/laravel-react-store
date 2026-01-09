<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Support\Facades\Auth;

class InvoiceController extends Controller
{
    /**
     * Function download.
     *
     * @param Order $order Description for $order.
     */
    public function download(Order $order)
    {
        // 🔓 Allow guest orders
        if ($order->user_id !== null) {
            // Logged-in order → ownership check
            if (!Auth::check()) {
                abort(403);
            }

            if (
                $order->user_id !== Auth::id() &&
                Auth::user()->role !== 'admin'
            ) {
                abort(403);
            }
        }

        // Load relations
        $order->load('items.product');

        // Generate PDF
        $pdf = Pdf::loadView('invoices.order', [
            'order' => $order,
        ]);

        return $pdf->download(
            'invoice-order-' . $order->id . '.pdf'
        );
    }
}
