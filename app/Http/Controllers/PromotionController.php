<?php

namespace App\Http\Controllers;

use App\Models\Promotion;
use Illuminate\Http\Request;

class PromotionController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Promotion::with('produits')->get();
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $data = $request->validate([
            'titre' => 'required|string|max:255',
            'description' => 'nullable|string',
            'reduction' => 'required|numeric|min:0|max:100',
            'date_debut' => 'required|date',
            'date_fin' => 'required|date|after_or_equal:date_debut',
            'produits' => 'array',
            'photo' => 'nullable|image|max:2048',
        ]);

        if ($request->hasFile('photo')) {
            $file = $request->file('photo');
            $data['photo'] = $file->store('promotions', 'public');
        }

        $promotion = Promotion::create($data);

        if ($request->has('produits')) {
            $promotion->produits()->sync($data['produits']);
        }

        return response()->json($promotion->load('produits'), 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Promotion $promotion)
    {
        return $promotion;
    }

    /**
     * Show the form for editing the specified resource.
     */


    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Promotion $promotion)
    {
        $data = $request->validate([
            'titre' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'reduction' => 'sometimes|required|numeric|min:0|max:100',
            'date_debut' => 'sometimes|required|date',
            'date_fin' => 'sometimes|required|date|after_or_equal:date_debut',
            'produits' => 'array',
            'photo' => 'nullable|image|max:2048',
        ]);

        // Gestion de l'upload de la photo
        if ($request->hasFile('photo')) {
            $file = $request->file('photo');
            $data['photo'] = $file->store('promotions', 'public');
        }

        $promotion->update($data);

        // Synchronisation des produits
        if ($request->has('produits')) {
            $promotion->produits()->sync($data['produits']);
        }

        return response()->json($promotion->load('produits'));
    }
    public function publicPromotions()
    {
        $today = now();
        $promotions = Promotion::with('produits')
            ->where('date_debut', '<=', $today)
            ->where('date_fin', '>=', $today)
            ->get();

        return response()->json($promotions);
    }


    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Promotion $promotion)
    {
        $promotion->delete();
        return response()->json(['message' => 'PromotionService supprimée']);
    }
}
