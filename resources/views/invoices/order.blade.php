<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
    <title>Invoice #{{ $order->id }}</title>
    <style>
        /* PDF specific resets */
        @page { margin: 0; }
        body {
            /* DejaVu Sans is required to show the ₹ symbol correctly */
            font-family: 'DejaVu Sans', sans-serif;
            font-size: 11px;
            color: #1e293b;
            margin: 0;
            padding: 0;
            background-color: #ffffff;
            line-height: 1.4;
        }

        .container { padding: 50px; }

        /* Modern Blueprint Header */
        .header-section {
            width: 100%;
            margin-bottom: 50px;
        }
        .brand-box {
            background-color: #0f172a;
            color: #ffffff;
            padding: 25px;
            display: inline-block;
            vertical-align: top;
            border-bottom: 5px solid #3b82f6;
        }
        .brand-name {
            font-size: 22px;
            font-weight: 900;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        .brand-name span { color: #3b82f6; }

        .document-type {
            float: right;
            text-align: right;
        }
        .document-type h1 {
            font-size: 40px;
            font-weight: 900;
            margin: 0;
            text-transform: uppercase;
            letter-spacing: -2px;
            color: #0f172a;
            line-height: 0.8;
        }
        .document-type p {
            margin: 8px 0 0 0;
            color: #3b82f6;
            font-weight: bold;
            letter-spacing: 3px;
            text-transform: uppercase;
            font-size: 10px;
        }

        /* Technical Info Grid */
        .grid-table {
            width: 100%;
            margin-bottom: 40px;
            border-top: 2px solid #0f172a;
            border-bottom: 1px solid #e2e8f0;
            padding: 25px 0;
        }
        .grid-col { width: 33.33%; vertical-align: top; }
        
        .label {
            font-size: 8px;
            font-weight: 900;
            text-transform: uppercase;
            color: #94a3b8;
            letter-spacing: 1.5px;
            margin-bottom: 6px;
        }
        .value { font-size: 11px; font-weight: bold; color: #0f172a; }

        /* Status Pill */
        .status-pill {
            display: inline-block;
            padding: 4px 10px;
            font-size: 8px;
            font-weight: 900;
            text-transform: uppercase;
            color: #ffffff;
            margin-top: 5px;
        }
        .processing { background: #f59e0b; }
        .shipped { background: #3b82f6; }
        .delivered { background: #10b981; }

        /* Items Manifest Table */
        table.items {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
        }
        table.items th {
            text-align: left;
            font-size: 9px;
            font-weight: 900;
            text-transform: uppercase;
            color: #ffffff;
            background-color: #0f172a;
            padding: 12px 10px;
            letter-spacing: 1px;
        }
        table.items td {
            padding: 15px 10px;
            border-bottom: 1px solid #f1f5f9;
        }
        .item-name { font-weight: bold; font-size: 12px; color: #0f172a; text-transform: uppercase; }
        .item-id { font-size: 8px; color: #64748b; margin-top: 3px; font-family: monospace; }

        /* Summary Sidebar Style */
        .summary-wrapper {
            width: 100%;
            margin-top: 30px;
        }
        .summary-container {
            float: right;
            width: 280px;
        }
        .summary-row {
            padding: 8px 0;
            border-bottom: 1px solid #f1f5f9;
        }
        .summary-row.total-final {
            border-bottom: none;
            padding-top: 15px;
        }
        .total-box {
            background-color: #f8fafc;
            border: 2px solid #0f172a;
            padding: 20px;
            text-align: right;
        }
        .summary-price { 
            font-size: 22px; 
            font-weight: 900; 
            color: #2563eb; 
            display: block;
            margin-top: 5px;
        }

        /* System Footer */
        .footer {
            clear: both;
            margin-top: 80px;
            padding: 30px;
            background-color: #f8fafc;
            border-top: 1px solid #e2e8f0;
            text-align: center;
        }
        .footer p { margin: 0; font-size: 9px; font-weight: bold; color: #64748b; text-transform: uppercase; letter-spacing: 1px; }
        .footer .highlight { color: #3b82f6; margin-top: 5px; display: block; }
    </style>
</head>

<body>
<div class="container">

    <div class="header-section">
        <div class="brand-box">
            <div class="brand-name">LARAREACT <span>STORE</span></div>
        </div>
        <div class="document-type">
            <h1>INVOICE</h1>
            <p>ORDER MANIFEST #{{ $order->id }}</p>
        </div>
    </div>

    <table class="grid-table">
        <tr>
            <td class="grid-col">
                <div class="label">Customer Identity</div>
                <div class="value">{{ $order->name }}</div>
                <div class="value" style="font-weight: normal; font-size: 9px; margin-top: 5px; color: #64748b;">
                    Internal Ref: USR-{{ $order->user_id ?? 'GUEST' }}
                </div>
            </td>
            <td class="grid-col">
                <div class="label">Date of Transaction</div>
                <div class="value">{{ $order->created_at->format('d M Y') }}</div>
                <div class="label" style="margin-top: 15px;">Payment Log</div>
                <div class="value" style="font-size: 8px; color: #3b82f6;">{{ $order->payment_intent_id ?? 'STRIPE_OFFLINE_VAL' }}</div>
            </td>
            <td class="grid-col" style="text-align: right;">
                <div class="label">Logistic Phase</div>
                <div class="status-pill {{ $order->status }}">
                    {{ $order->status }}
                </div>
                @if($order->tracking_code)
                    <div class="label" style="margin-top: 15px;">Tracking Identifier</div>
                    <div class="value" style="font-size: 10px; font-family: monospace;">{{ $order->tracking_code }}</div>
                @endif
            </td>
        </tr>
    </table>

    <table class="items">
        <thead>
            <tr>
                <th width="55%">Product Detail</th>
                <th width="15%" style="text-align: center;">Qty</th>
                <th width="15%" style="text-align: right;">Unit Rate</th>
                <th width="15%" style="text-align: right;">Final Val.</th>
            </tr>
        </thead>
        <tbody>
            @foreach ($order->items as $item)
                <tr>
                    <td>
                        <div class="item-name">{{ $item->product->name ?? 'GENERAL ASSET' }}</div>
                        <div class="item-id">UUID: {{ strtoupper(substr(md5($item->id), 0, 12)) }}</div>
                    </td>
                    <td style="text-align: center;" class="value">{{ $item->qty }}</td>
                    <td style="text-align: right;" class="value">₹{{ number_format($item->price, 2) }}</td>
                    <td style="text-align: right; font-size: 13px;" class="value">₹{{ number_format($item->price * $item->qty, 2) }}</td>
                </tr>
            @endforeach
        </tbody>
    </table>

    <div class="summary-wrapper">
        <div class="summary-container">
            <div class="summary-row">
                <span class="label">Gross Subtotal</span>
                <span class="value" style="float: right;">₹{{ number_format($order->total_price, 2) }}</span>
            </div>
            <div class="summary-row total-final">
                <div class="total-box">
                    <span class="label">Grand Total Valuation</span>
                    <span class="summary-price">{{ number_format($order->total_price, 2) }}</span>
                </div>
            </div>
        </div>
    </div>

    <div class="footer">
        <p>This is an electronically generated manifest and requires no physical signature.</p>
        <span class="highlight">LARAREACT OFFICIAL SECURE DOCUMENT</span>
    </div>

</div>
</body>
</html>