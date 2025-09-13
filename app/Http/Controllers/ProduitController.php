<?php

namespace App\Http\Controllers;

use App\Models\Produit;
use Illuminate\Http\Request;

class ProduitController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    /*public function index()
    {
        return Produit::all();
    }*/
    public function index()
    {
        return Produit::with('promotions')->get();
    }


    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'nom' => 'required|string|max:255',
            'prix' => 'required|numeric',
            'stock' => 'required|integer',
            'photo' => 'nullable|file|mimes:jpg,jpeg,png|max:2048',
        ]);

        $data = $request->except('photo');

        if ($request->hasFile('photo')) {
            $path = $request->file('photo')->store('produits', 'public');
            $data['photo'] = $path;
        }

        $produit = Produit::create($data);

        return response()->json($produit, 201);
    }

    /**
     * Display the specified resource.
     */
    /*public function show($id)
    {
        $produit = Produit::findOrFail($id);
        return response()->json($produit);
    }*/
    public function show($id)
    {
        return Produit::with('promotions')->findOrFail($id);
    }

    public function recents()
    {
        return Produit::with('promotions')
            ->orderBy('created_at', 'desc')
            ->take(5)
            ->get();
    }


    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Produit $produit)
    {
        $request->validate([
            'nom' => 'required|string|max:255',
            'prix' => 'required|numeric',
            'stock' => 'required|integer',
            'photo' => 'nullable|file|mimes:jpg,jpeg,png|max:2048',
        ]);

        $data = $request->except('photo');

        if ($request->hasFile('photo')) {
            $path = $request->file('photo')->store('produits', 'public');
            $data['photo'] = $path;
        }

        $produit->update($data);
        return response()->json($produit);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Produit $produit)
    {
        $produit->delete();
        return response()->json(['message' => 'Produit supprimé']);
    }
}
