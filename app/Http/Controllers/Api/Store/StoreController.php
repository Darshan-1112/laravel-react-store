<?php

namespace App\Http\Controllers\Api\Store;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\Category;
use Illuminate\Http\Request;

class StoreController extends Controller
{
    /**
     * List products (with optional category filter).
     */
    public function index(Request $request)
    {
        $query = Product::with('category');

        if ($request->filled('category')) {
            $category = Category::where(
                'slug',
                $request->category
            )->first();

            if ($category) {
                $query->where('category_id', $category->id);
            }
        }

        return response()->json([
            'success' => true,
            'data' => [
                'products' => $query->get(),
                'selectedCategory' => $request->category,
            ],
        ]);
    }
}
