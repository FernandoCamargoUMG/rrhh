<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\PaisController;
use App\Http\Controllers\DepartamentoController;
use App\Http\Controllers\MunicipioController;
use App\Http\Controllers\EmpresaController;
use App\Http\Controllers\ColaboradorController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

// Rutas de recursos API
Route::apiResource('paises', PaisController::class);
Route::apiResource('departamentos', DepartamentoController::class);
Route::apiResource('municipios', MunicipioController::class);
Route::apiResource('empresas', EmpresaController::class);
Route::apiResource('colaboradores', ColaboradorController::class);

// Rutas adicionales para asociaciones
Route::post('colaboradores/{id}/empresas', [ColaboradorController::class, 'asociarEmpresas']);
Route::get('colaboradores/{id}/empresas', [ColaboradorController::class, 'empresas']);
