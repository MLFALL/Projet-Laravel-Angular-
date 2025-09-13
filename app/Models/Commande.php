<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Commande extends Model
{
    use HasFactory;
    protected $fillable = [
        'user_id',
        'statut',
        'total',
        'mode_paiement',
    ];
    public function user() {
        return $this->belongsTo(User::class);
    }

    public function produits() {
        return $this->belongsToMany(Produit::class, 'commande_produit')
            ->withPivot('quantite', 'prix_unitaire');
    }

}
