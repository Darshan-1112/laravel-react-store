<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;

class OrderPlacedNotification extends Notification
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
        return ['database'];
    }

    /**
     * Store notification in database.
     */
    public function toDatabase($notifiable)
    {
        return [
            'message'  => 'Your order #' . $this->order->id . ' has been placed successfully.',
            'order_id' => $this->order->id,
        ];
    }
}
