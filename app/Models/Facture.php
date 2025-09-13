<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Facture extends Model
{
    use HasFactory;
    protected $fillable = ['commande_id','pdf_path'];
    public function commande()
    {
        return $this->belongsTo(Commande::class);
    }
}
