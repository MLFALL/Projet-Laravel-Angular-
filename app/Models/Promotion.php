<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Promotion extends Model
{
    use HasFactory;
    protected $fillable = ['titre','description','reduction','date_debut','date_fin','photo'];

    public function produits()
    {
        return $this->belongsToMany(Produit::class, 'produit_promotion');
    }


}
