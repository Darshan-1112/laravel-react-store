<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Invoice</title>

    <style>
        body {
            font-family: DejaVu Sans, sans-serif;
            font-size: 13px;
            color: #333;
            margin: 0;
            padding: 0;
        }

        .container {
            padding: 30px;
        }

        /* Header */
        .header {
            border-bottom: 2px solid #111;
            padding-bottom: 15px;
            margin-bottom: 20px;
        }

        .brand {
            font-size: 22px;
            font-weight: bold;
            color: #111;
        }

        .invoice-title {
            text-align: right;
            font-size: 18px;
            font-weight: bold;
        }

        /* Order Info */
        .info {
            margin-top: 20px;
        }

        .info-table {
            width: 100%;
            border-collapse: collapse;
        }

        .info-table td {
            padding: 6px 0;
        }

        .label {
            font-weight: bold;
            color: #555;
        }

        /* Status Badge */
        .status {
            display: inline-block;
            padding: 4px 10px;
            border-radius: 12px;
            font-size: 12px;
            font-weight: bold;
            color: #fff;
        }

        .processing { background: #f59e0b; }
        .shipped { background: #3b82f6; }
        .delivered { background: #16a34a; }

        /* Items Table */
        table.items {
            width: 100%;
            border-collapse: collapse;
            margin-top: 25px;
        }

        table.items th {
            background: #f3f4f6;
            border: 1px solid #ddd;
            padding: 10px;
            text-align: left;
            font-weight: bold;
        }

        table.items td {
            border: 1px solid #ddd;
            padding: 10px;
        }

        table.items tr:nth-child(even) {
            background: #fafafa;
        }

        /* Total */
        .total-box {
            margin-top: 20px;
            text-align: right;
        }

        .total-label {
            font-size: 14px;
            font-weight: bold;
            color: #555;
        }

        .total-amount {
            font-size: 18px;
            font-weight: bold;
            color: #111;
        }

        /* Footer */
        .footer {
            border-top: 1px solid #ddd;
            margin-top: 30px;
            padding-top: 15px;
            text-align: center;
            font-size: 12px;
            color: #777;
        }
    </style>
</head>

<body>
<div class="container">

    <!-- Header -->
    <div class="header">
        <table width="100%">
            <tr>
                <td class="brand">LaraReact Store</td>
                <td class="invoice-title">INVOICE</td>
            </tr>
        </table>
    </div>

    <!-- Order Info -->
    <div class="info">
        <table class="info-table">
            <tr>
                <td class="label">Order ID:</td>
                <td>#{{ $order->id }}</td>

                <td class="label">Status:</td>
                <td>
                    <span class="status {{ $order->status }}">
                        {{ strtoupper($order->status) }}
                    </span>
                </td>
            </tr>

            <tr>
                <td class="label">Customer:</td>
                <td>{{ $order->name }}</td>

                <td class="label">Tracking:</td>
                <td>{{ $order->tracking_code }}</td>
            </tr>

            <tr>
                <td class="label">Date:</td>
                <td>{{ $order->created_at->format('d M Y') }}</td>
            </tr>
        </table>
    </div>

    <!-- Items -->
    <table class="items">
        <thead>
            <tr>
                <th>Product</th>
                <th width="80">Qty</th>
                <th width="120">Price</th>
                <th width="120">Subtotal</th>
            </tr>
        </thead>

        <tbody>
            @foreach ($order->items as $item)
                <tr>
                    <td>{{ $item->product->name ?? 'N/A' }}</td>
                    <td>{{ $item->qty }}</td>
                    <td>₹{{ number_format($item->price, 2) }}</td>
                    <td>₹{{ number_format($item->price * $item->qty, 2) }}</td>
                </tr>
            @endforeach
        </tbody>
    </table>

    <!-- Total -->
    <div class="total-box">
        <div class="total-label">Grand Total</div>
        <div class="total-amount">
            ₹{{ number_format($order->total_price, 2) }}
        </div>
    </div>

    <!-- Footer -->
    <div class="footer">
        Thank you for shopping with <strong>LaraReact Store</strong><br>
        This is a system generated invoice.
    </div>

</div>
</body>
</html>
