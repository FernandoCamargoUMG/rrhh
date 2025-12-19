<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Colaborador extends Model
{
    protected $table = 'colaboradores';

    protected $fillable = [
        'nombre_completo',
        'edad',
        'telefono',
        'email'
    ];

    public function empresas(): BelongsToMany
    {
        return $this->belongsToMany(Empresa::class, 'colaborador_empresa');
    }
}
