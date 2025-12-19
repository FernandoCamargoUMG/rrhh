<?php

namespace App\Http\Controllers;

use App\Models\Municipio;
use Illuminate\Http\Request;

class MunicipioController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Municipio::with('departamento')->get();
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nombre' => 'required|string|max:100',
            'departamento_id' => 'required|exists:departamentos,id',
        ]);

        $municipio = Municipio::create($validated);
        return response()->json($municipio, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $municipio = Municipio::with(['departamento', 'empresas'])->findOrFail($id);
        return response()->json($municipio);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $municipio = Municipio::findOrFail($id);
        
        $validated = $request->validate([
            'nombre' => 'required|string|max:100',
            'departamento_id' => 'required|exists:departamentos,id',
        ]);

        $municipio->update($validated);
        return response()->json($municipio);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $municipio = Municipio::findOrFail($id);
        $municipio->delete();
        return response()->json(null, 204);
    }
}
