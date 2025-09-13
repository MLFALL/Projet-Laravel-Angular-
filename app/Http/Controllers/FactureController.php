<?php

namespace App\Http\Controllers;

use App\Models\Commande;
use App\Models\Facture;
use App\Notifications\FactureCreeNotification;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Barryvdh\DomPDF\PDF;

class FactureController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Facture::with('commande')->get();
    }



    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show($id) {
        $commande = Commande::with('produits','user')->findOrFail($id);

        $pdf = \Barryvdh\DomPDF\Facade\Pdf::loadView('facture', compact('commande'));

        $path = 'factures/facture-'.$commande->id.'.pdf';
        Storage::disk('public')->put($path, $pdf->output());

        $facture = Facture::updateOrCreate(
            ['commande_id' => $commande->id],
            ['pdf_path' => $path]
        );
        $commande->user->notify(new FactureCreeNotification($facture));
        return response()->download(storage_path("app/public/{$path}"), 'facture-'.$commande->id.'.pdf');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Facture $facture)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Facture $facture)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Facture $facture)
    {
        //
    }
}
