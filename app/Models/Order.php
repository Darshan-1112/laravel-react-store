<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\User;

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

    /**
     * Function user.
     */
    public function user()
{
    return $this->belongsTo(User::class);
}

    
}
