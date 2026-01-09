<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    protected $fillable = [
    'user_id',
    'name',
    'address',
    'city',
    'phone',
    'total_price',
    'status',
    'tracking_code',
    'payment_intent_id',
    'payment_method',
    'payment_status',
];




    /**
     * Function items.
     */
    public function items()
    {
        return $this->hasMany(\App\Models\OrderItem::class);
    }
}
