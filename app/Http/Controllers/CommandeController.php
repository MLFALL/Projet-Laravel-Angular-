<?php

namespace App\Http\Controllers;

use App\Mail\FactureMail;
use App\Models\Commande;
use App\Models\Facture;
use App\Models\Produit;
use App\Notifications\CommandeStatusNotification;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Storage;

class CommandeController extends Controller
{

    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Commande::with('produits')->get();
    }


    /**
     * Store a newly created resource in storage.
     */
    /*public function store(Request $request)
    {
        $request->validate([
            'produits' => 'required|array',
            'mode_paiement' => 'required|in:livraison,en_ligne'
        ]);

        $commande = Commande::create([
            'user_id' => $request->user()->id,
            'statut' => 'en_preparation',
            'mode_paiement' => $request->mode_paiement,
            'total' => 0,
        ]);

        $total = 0;

        foreach ($request->produits as $p) {
            $produit = Produit::findOrFail($p['id']);

            // Vérifier s'il y a une promotion valide
            $promotion = $produit->promotions()
                ->where('date_debut', '<=', now())
                ->where('date_fin', '>=', now())
                ->first();

            $prixFinal = $produit->prix;
            if ($promotion) {
                $prixFinal = $produit->prix * (1 - $promotion->reduction / 100);
            }

            $commande->produits()->attach($produit->id, [
                'quantite' => $p['quantite'],
                'prix_unitaire' => $prixFinal
            ]);

            $total += $prixFinal * $p['quantite'];
        }

        // Mettre à jour le total final
        $commande->update(['total' => $total]);

        // ==== Génération de la facture PDF ====
        $pdf = Pdf::loadView('facture', ['commande' => $commande]);
        $path = 'factures/facture-'.$commande->id.'.pdf';
        Storage::disk('public')->put($path, $pdf->output());

        $facture = Facture::updateOrCreate(
            ['commande_id' => $commande->id],
            ['pdf_path' => $path]
        );

        // ==== Envoi automatique de la facture par mail ====
        Mail::to($commande->user->email)->send(new FactureMail($facture));

        return response()->json([
            'commande' => $commande->load('produits'),
            'message' => 'Commande créée et facture envoyée par mail'
        ], 201);
    }*/
    public function store(Request $request)
    {
        $request->validate([
            'produits' => 'required|array',
            'mode_paiement' => 'required|in:livraison,en_ligne'
        ]);

        $user = $request->user();

        // Création de la commande
        $commande = Commande::create([
            'user_id' => $user->id,
            'statut' => 'en_preparation',
            'mode_paiement' => $request->mode_paiement,
            'total' => 0,
        ]);

        $total = 0;

        foreach ($request->produits as $p) {
            $produit = Produit::findOrFail($p['id']);

            // Vérifier s'il y a une promotion valide
            $promotion = $produit->promotions()
                ->where('date_debut', '<=', now())
                ->where('date_fin', '>=', now())
                ->first();

            $prixFinal = $produit->prix;
            if ($promotion) {
                $prixFinal = $produit->prix * (1 - $promotion->reduction / 100);
            }

            $commande->produits()->attach($produit->id, [
                'quantite' => $p['quantite'],
                'prix_unitaire' => $prixFinal
            ]);

            $total += $prixFinal * $p['quantite'];
        }

        // Mettre à jour le total final
        $commande->update(['total' => $total]);

        // ==== Génération de la facture PDF ====
        $pdf = \Barryvdh\DomPDF\Facade\Pdf::loadView('facture', ['commande' => $commande]);
        $path = 'factures/facture-'.$commande->id.'.pdf';
        \Illuminate\Support\Facades\Storage::disk('public')->put($path, $pdf->output());

        $facture = \App\Models\Facture::updateOrCreate(
            ['commande_id' => $commande->id],
            ['pdf_path' => $path]
        );

        // ==== Envoi automatique de la facture par mail ====
        \Illuminate\Support\Facades\Mail::to($user->email)->send(new \App\Mail\FactureMail($facture));

        return response()->json([
            'commande' => $commande->load('produits'),
            'facture_id' => $facture->id,
            'facture_url' => asset("storage/{$path}"), // URL directe pour téléchargement
            'message' => 'Commande créée et facture envoyée par mail'
        ], 201);
    }



    /**
     * Display the specified resource.
     */
    public function show(Commande $commande)
    {
        return $commande->load('produits');
    }


    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Commande $commande)
    {
        $request->validate([
            'statut' => 'required|string|in:en_preparation,pretes,en_livraison,livree'
        ]);

        $commande->update(['statut' => $request->statut]);

        // Envoyer notification à l'utilisateur
        if ($commande->user) {
            $commande->user->notify(new CommandeStatusNotification($commande));
        }

        return $commande;
    }
    /**
     * Lister les commandes du client connecté
     */
    public function myOrders(Request $request)
    {
        $user = $request->user();

        // Récupère les commandes avec les produits attachés
        $commandes = Commande::with('produits')
            ->where('user_id', $user->id)
            ->get();

        return response()->json($commandes);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Commande $commande)
    {
        //
    }
}
