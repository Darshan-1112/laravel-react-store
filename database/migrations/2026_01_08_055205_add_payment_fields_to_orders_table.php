<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Function up.
     */
    public function up(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->string('payment_status')->nullable()->after('status');
            $table->string('payment_method')->nullable()->after('payment_status');
            $table->string('payment_intent_id')->nullable()->after('payment_method');
        });
    }

    /**
     * Function down.
     */
    public function down(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->dropColumn([
                'payment_status',
                'payment_method',
                'payment_intent_id',
            ]);
        });
    }
};

