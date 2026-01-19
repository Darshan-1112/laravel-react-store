<?php

namespace App\Http\Controllers\Api\Orders;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Support\Facades\Storage;

class InvoiceController extends Controller
{
    // ✅ USER INVOICE
    public function download(Order $order)
    {
        $order->load('items.product', 'user');

        $pdf = Pdf::loadView('invoices.order', compact('order'));

        $fileName = "invoice-{$order->id}.pdf";
        $path = "invoices/{$fileName}";

        // ✅ SAVE PDF
        Storage::disk('public')->put($path, $pdf->output());

        return response()->json([
            'success' => true,
            'invoice_url' => asset("storage/{$path}")
        ]);
    }

    // ✅ GUEST INVOICE
    public function guestDownload(string $tracking)
    {
        $order = Order::where('tracking_code', $tracking)
            ->with('items.product', 'user')
            ->firstOrFail();

        $pdf = Pdf::loadView('invoices.order', compact('order'));

        $fileName = "invoice-{$order->id}.pdf";
        $path = "invoices/{$fileName}";

        Storage::disk('public')->put($path, $pdf->output());

        return response()->json([
            'success' => true,
            'invoice_url' => asset("storage/{$path}")
        ]);
    }
}
