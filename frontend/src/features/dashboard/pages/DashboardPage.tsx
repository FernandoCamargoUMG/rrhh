export default function DashboardPage() {
    return (
        <div>
            {/* Título de la página */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold" style={{ color: '#e5e5e5' }}>
                    Vista General
                </h1>
                <p className="mt-1" style={{ color: '#a3a3a3' }}>
                    Bienvenido
                </p>
            </div>

            {/* Cards de estadísticas */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="rounded-xl p-6" style={{ backgroundColor: '#1a1a1a', borderWidth: '1px', borderColor: '#2a2a2a' }}>
                    <h3 className="text-lg font-semibold mb-2" style={{ color: '#e5e5e5' }}>Total Colaboradores</h3>
                    <p className="text-3xl font-bold text-primary-500">0</p>
                </div>

                <div className="rounded-xl p-6" style={{ backgroundColor: '#1a1a1a', borderWidth: '1px', borderColor: '#2a2a2a' }}>
                    <h3 className="text-lg font-semibold mb-2" style={{ color: '#e5e5e5' }}>Total Empresas</h3>
                    <p className="text-3xl font-bold text-primary-500">0</p>
                </div>

                <div className="rounded-xl p-6" style={{ backgroundColor: '#1a1a1a', borderWidth: '1px', borderColor: '#2a2a2a' }}>
                    <h3 className="text-lg font-semibold mb-2" style={{ color: '#e5e5e5' }}>Departamentos</h3>
                    <p className="text-3xl font-bold text-primary-500">0</p>
                </div>
            </div>
        </div>
    );
}
