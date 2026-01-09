<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class FixPaymentStatusNullableV2 extends Migration
{
    /**
     * Function up.
     */
    public function up(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->string('payment_status')
                ->nullable()
                ->default(null)
                ->change();
        });
    }

    /**
     * Function down.
     */
    public function down(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->string('payment_status')
                ->nullable(false)
                ->default('pending')
                ->change();
        });
    }
}
