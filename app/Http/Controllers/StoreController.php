<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Category;
use Illuminate\Http\Request;
use Inertia\Inertia;
class StoreController extends Controller
{
    //
    /**
     * Function index.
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

        return Inertia::render('Store/Index', [
            'products' => $query->get(),
            'selectedCategory' => $request->category,
        ]);
    }
}
