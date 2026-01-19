<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;
/*
|--------------------------------------------------------------------------
| API CONTROLLERS
|--------------------------------------------------------------------------
*/

use App\Http\Controllers\Api\Store\StoreController;
use App\Http\Controllers\Api\Orders\OrderController;
use App\Http\Controllers\Api\Orders\UserOrderController;
use App\Http\Controllers\Api\Orders\InvoiceController;
use App\Http\Controllers\Api\Admin\ProductController;
use App\Http\Controllers\Api\Admin\OrderAdminController;
use App\Http\Controllers\Api\Auth\ProfileController;
use App\Http\Controllers\Api\Payments\StripeController;
use App\Http\Controllers\Api\Auth\AuthController;
use App\Http\Controllers\Api\Auth\RegisterController;

/*
|--------------------------------------------------------------------------
| PUBLIC STORE (API)
|--------------------------------------------------------------------------
*/
Route::post('/register', [RegisterController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::get('/store', [StoreController::class, 'index']);

/*
|--------------------------------------------------------------------------
| PUBLIC (GUEST-SAFE) ROUTES
|--------------------------------------------------------------------------
*/
// Route::post('/cart',  [OrderController::class,'store']);
Route::post('/checkout', [OrderController::class, 'store']);
Route::get('/track/{tracking}', [UserOrderController::class, 'track']);
Route::get('/orders/{order}/invoice', [InvoiceController::class, 'download']);
Route::post('/stripe/payment-intent', [StripeController::class, 'createPaymentIntent']);
Route::get('/orders/guest/{tracking}/invoice', [InvoiceController::class, 'guestDownload']);
/*
|--------------------------------------------------------------------------
| AUTHENTICATED USER ROUTES
|--------------------------------------------------------------------------
*/

Route::middleware('auth:sanctum')->group(function () {

    
    
    
    // User orders
    Route::get('/orders', [UserOrderController::class, 'index']);
    Route::get('/orders/{order}', [UserOrderController::class, 'show']);

    // Profile (FIXED: edit instead of show)
    Route::get('/profile', [ProfileController::class, 'edit']);
    Route::put('/profile', [ProfileController::class, 'update']);
    Route::delete('/profile', [ProfileController::class, 'destroy']);

     // ✅ LOGOUT (ADD THIS)
    
   
   
});


/*
|--------------------------------------------------------------------------
| ADMIN PANEL (ADMIN API)
|--------------------------------------------------------------------------
*/

Route::middleware(['auth:sanctum', 'admin'])
    ->prefix('admin')
    ->group(function () {
        // Dashboard
        Route::get('/dashboard', [OrderAdminController::class, 'dashboard']);

        // Products
        Route::get('/products', [ProductController::class, 'index']);
        Route::get('/products/create', [ProductController::class, 'create']);

        Route::post('/products', [ProductController::class, 'store']);
        // Route::get('/products/{product}', [ProductController::class, 'show']);
        Route::get('/products/{product}/edit', [ProductController::class, 'edit']);

        Route::put('/products/{product}', [ProductController::class, 'update']);
        Route::delete('/products/{product}', [ProductController::class, 'destroy']);

        // Orders
        Route::get('/orders', [OrderAdminController::class, 'index']);
        Route::get('/orders/{order}', [OrderAdminController::class, 'show']);
        Route::patch('/orders/{order}', [OrderAdminController::class, 'update']);

        Route::post('/logout', function (Request $request) {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'success' => true,
        ]);
    });
});

Route::middleware('auth:sanctum')->post('/logout', function (Request $request) {
    $request->user()->currentAccessToken()->delete();

    return response()->json(['success' => true]);
});


