<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\Orders\InvoiceController;

/*
|--------------------------------------------------------------------------
| INVOICE DOWNLOAD (MUST BE ABOVE SPA CATCH-ALL)
|--------------------------------------------------------------------------
*/

// ✅ AUTH USER INVOICE
// Route::get('/orders/{order}/invoice', [InvoiceController::class, 'download'])
    // ->middleware('auth:sanctum');

// ✅ GUEST INVOICE (TRACKING)
// Route::get('/track/{tracking}/invoice', [InvoiceController::class, 'guestDownload']);

/*
|--------------------------------------------------------------------------
| SPA ENTRY POINT (MUST BE LAST)
|--------------------------------------------------------------------------
*/
Route::view('/{any}', 'app')->where('any', '.*');
