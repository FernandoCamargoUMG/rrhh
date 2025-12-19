<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\PaisController;
use App\Http\Controllers\DepartamentoController;
use App\Http\Controllers\MunicipioController;
use App\Http\Controllers\EmpresaController;
use App\Http\Controllers\ColaboradorController;

// ==========================================
// RUTAS DE AUTENTICACIÓN (PÚBLICAS)
// ==========================================
Route::group(['prefix' => 'auth'], function () {
    Route::post('register', [AuthController::class, 'register']);
    Route::post('login', [AuthController::class, 'login']);
    
    // Rutas protegidas del grupo auth
    Route::middleware('auth:api')->group(function () {
        Route::post('logout', [AuthController::class, 'logout']);
        Route::post('refresh', [AuthController::class, 'refresh']);
        Route::get('me', [AuthController::class, 'me']);
    });
});

// ==========================================
// RUTAS PROTEGIDAS (REQUIEREN AUTENTICACIÓN)
// ==========================================
Route::middleware('auth:api')->group(function () {
    
    // Rutas de recursos API
    Route::apiResource('paises', PaisController::class);
    Route::apiResource('departamentos', DepartamentoController::class);
    Route::apiResource('municipios', MunicipioController::class);
    Route::apiResource('empresas', EmpresaController::class);
    Route::apiResource('colaboradores', ColaboradorController::class);

    // Rutas adicionales para asociaciones
    Route::post('colaboradores/{id}/empresas', [ColaboradorController::class, 'asociarEmpresas']);
    Route::get('colaboradores/{id}/empresas', [ColaboradorController::class, 'empresas']);
});
