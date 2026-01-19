<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;

class ProductController extends Controller
{
    
    /**
     * Function index.
     */
    public function index()
    {
        return response()->json([
            'success' => true,
            'data' => [
                'products' => Product::with('category')->latest()->get(),
            ],
        ]);
    }



    /**
     * Function create.
     */
    public function create()
    {
        return response()->json([
            'success' => true,
            'data' => [
                'categories' => Category::all(),
            ],
        ]);
    }


    /**
     * Function store.
     *
     * @param Request $request Description for $request.
     */
    public function store(Request $request)
    {
        $data = $request->validate([
            'name'        => 'required|string|max:255',
            'category_id' => 'required|exists:categories,id',
            'price'       => 'required|numeric',
            'stock'       => 'required|integer',
            'description' => 'nullable|string',
            'image'       => 'nullable|image|max:2048',
        ]);

        if ($request->hasFile('image')) {
            $data['image_url'] = $request->file('image')->store('products', 'public');
        }

        // ✅ UNIQUE SLUG LOGIC (UNCHANGED)
        $baseSlug = Str::slug($data['name']);
        $slug = $baseSlug;
        $count = 1;

        while (Product::where('slug', $slug)->exists()) {
            $slug = $baseSlug . '-' . $count;
            $count++;
        }

        $data['slug'] = $slug;

        $product = Product::create($data);

        return response()->json([
            'success' => true,
            'message' => 'Product created successfully',
            'data' => [
                'product' => $product
            ]
        ], 201);
    }


    /**
     * Function edit.
     *
     * @param Product $product Description for $product.
     */
    public function edit(Product $product)
    {
        return response()->json([
            'success' => true,
            'data' => [
                'product'    => $product,
                'categories' => Category::all(),
            ],
        ]);
    }


    /**
     * Function update.
     *
     * @param Request $request Description for $request.
     * @param Product $product Description for $product.
     */
    public function update(Request $request, Product $product)
    {
        $data = $request->validate([
            'name'        => 'required|string|max:255',
            'category_id' => 'required|exists:categories,id',
            'price'       => 'required|numeric',
            'stock'       => 'required|integer',
            'description' => 'nullable|string',
            'image'       => 'nullable|image|max:2048',
        ]);

        if ($request->hasFile('image')) {
            if ($product->image_url) {
                Storage::disk('public')->delete($product->image_url);
            }
            $data['image_url'] = $request->file('image')->store('products', 'public');
        }

        // ✅ UNIQUE SLUG LOGIC (UNCHANGED)
        $baseSlug = Str::slug($data['name']);
        $slug = $baseSlug;
        $count = 1;

        while (
            Product::where('slug', $slug)
            ->where('id', '!=', $product->id)
            ->exists()
        ) {
            $slug = $baseSlug . '-' . $count;
            $count++;
        }

        $data['slug'] = $slug;

        $product->update($data);

        return response()->json([
            'success' => true,
            'message' => 'Product updated successfully',
            'data' => [
                'product' => $product
            ]
        ]);
    }



    /**
     * Function destroy.
     *
     * @param Product $product Description for $product.
     */
    public function destroy(Product $product)
    {
        if ($product->image_url) {
            Storage::disk('public')->delete($product->image_url);
        }

        $product->delete();

        return response()->json([
            'success' => true,
            'message' => 'Product deleted successfully'
        ]);
    }

}
