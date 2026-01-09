<?php

use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\StoreController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\UserOrderController;
use App\Http\Controllers\InvoiceController;
use App\Http\Controllers\Admin\ProductController;
use App\Http\Controllers\Admin\OrderAdminController;
use Barryvdh\DomPDF\Facade\Pdf;

/*
|--------------------------------------------------------------------------
| PUBLIC STORE
|--------------------------------------------------------------------------
*/

Route::get('/', [StoreController::class, 'index'])
    ->name('store.index');

/*
|--------------------------------------------------------------------------
| CART + CHECKOUT (USER ONLY)
|--------------------------------------------------------------------------
*/


Route::get('/cart', fn() => Inertia::render('Store/Cart'))
    ->name('store.cart');

Route::get('/checkout', fn() => Inertia::render('Store/Checkout'))
    ->name('store.checkout');

Route::post('/checkout', [OrderController::class, 'store'])
    ->name('checkout.store');

Route::get('/track/{tracking}', [UserOrderController::class, 'track'])
    ->name('order.track');

    Route::get('/orders/{order}/invoice', [InvoiceController::class, 'download'])
        ->name('orders.invoice');

/*
|--------------------------------------------------------------------------
| USER ORDERS (AUTH)
|--------------------------------------------------------------------------
*/

Route::middleware('auth')->group(function () {

    Route::get('/orders', [UserOrderController::class, 'index'])
        ->name('orders.index');

    Route::get('/orders/{order}', [UserOrderController::class, 'show'])
        ->name('orders.show');

    
});

/*
|--------------------------------------------------------------------------
| ADMIN PANEL (ADMIN ONLY)
|--------------------------------------------------------------------------
*/

Route::middleware(['auth', 'isAdmin'])
    ->prefix('admin')
    ->name('admin.')
    ->group(function () {

        // Dashboard
        Route::get('/dashboard', [OrderAdminController::class, 'dashboard'])
            ->name('dashboard');

        // Products
        Route::resource('products', ProductController::class);

        // Orders
        Route::get('/orders', [OrderAdminController::class, 'index'])
            ->name('orders.index');

        Route::get('/orders/{order}', [OrderAdminController::class, 'show'])
            ->name('orders.show');

        Route::patch('/orders/{order}', [OrderAdminController::class, 'update'])
            ->name('orders.update');
});

/*
|--------------------------------------------------------------------------
| PROFILE (BREEZE)
|--------------------------------------------------------------------------
*/

Route::middleware('auth')->group(function () {

    Route::get('/profile', [ProfileController::class, 'edit'])
        ->name('profile.edit');

    Route::patch('/profile', [ProfileController::class, 'update'])
        ->name('profile.update');

    Route::delete('/profile', [ProfileController::class, 'destroy'])
        ->name('profile.destroy');
});

/*
|--------------------------------------------------------------------------
| PDF SYSTEM TEST (OPTIONAL)
|--------------------------------------------------------------------------
*/

Route::get('/__pdf-test', function () {
    $pdf = Pdf::loadHTML('<h1>PDF SYSTEM OK</h1>');
    return $pdf->download('system-test.pdf');
});

Route::post('/stripe/payment-intent', [OrderController::class, 'createPaymentIntent'])
    ->name('stripe.intent');



/*
|--------------------------------------------------------------------------
| AUTH ROUTES
|--------------------------------------------------------------------------
*/

require __DIR__ . '/auth.php';
