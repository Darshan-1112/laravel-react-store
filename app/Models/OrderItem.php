<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class OrderItem extends Model
{
    protected $fillable = [
        'order_id',
        'product_id',
        'qty',
        'price',
    ];

    // ✅ REQUIRED RELATIONSHIP
    /**
     * Function product.
     */
    public function product()
    {
         return $this->belongsTo(\App\Models\Product::class);
    }

    // (Optional but good practice)
    /**
     * Function order.
     */
    public function order()
    {
        return $this->belongsTo(Order::class);
    }
}
