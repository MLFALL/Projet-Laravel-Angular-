<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Produit extends Model
{
    use HasFactory;

    protected $fillable = ['nom','description','prix','stock','categorie','photo','allergenes'];
    protected $casts = [
        'allergenes' => 'array',
    ];

    public function commandes() {
        return $this->belongsToMany(Commande::class, 'commande_produit')
            ->withPivot('quantite', 'prix_unitaire');
    }

    public function promotions()
    {
        return $this->belongsToMany(Promotion::class, 'produit_promotion');
    }

}
