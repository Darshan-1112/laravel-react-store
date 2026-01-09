<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;

class NewOrderAdminNotification extends Notification
{
    use Queueable;

    public $order;

    /**
     * Create a new notification instance.
     */
    public function __construct($order)
    {
        $this->order = $order;
    }

    /**
     * Get the notification's delivery channels.
     */
    public function via($notifiable)
    {
        return ['database']; // ✅ DATABASE ONLY
    }

    /**
     * Store notification in database.
     */
    public function toDatabase($notifiable)
    {
        return [
            'message'  => 'New order placed. Order #' . $this->order->id,
            'order_id' => $this->order->id,
        ];
    }
}
