import SemaforoDepartamentos from '../../components/admin/SemaforoDepartamentos';
import GraficaTendencia from '../../components/admin/GraficaTendencia';
import ResumenCasos from '../../components/admin/ResumenCasos';
import TablaAlertas from '../../components/admin/TablaAlertas';

function DashboardAdmin() {
    const ahora = new Date().toLocaleString('es-CR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

    return (
        <div style={{ padding: 32 }}>

            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
                <div>
                    <h1 style={{ fontSize: 22, fontWeight: 800, color: '#1E293B', margin: '0 0 4px' }}>
                        Panel de Control General
                    </h1>
                    <p style={{ fontSize: 13, color: '#94A3B8', margin: 0 }}>
                        Última actualización: {ahora}
                    </p>
                </div>
                <button style={{
                    padding: '10px 20px', background: '#fff', color: '#1E293B',
                    border: '1.5px solid #E2E8F0', borderRadius: 8, fontSize: 13,
                    fontWeight: 600, cursor: 'pointer'
                }}>
                    Ver Reporte Detallado →
                </button>
            </div>

            {/* Semáforo por departamentos */}
            <div style={{ marginBottom: 24 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <div>
                        <h2 style={{ fontSize: 15, fontWeight: 700, color: '#1E293B', margin: '0 0 2px' }}>
                            Estado Emocional por Departamento
                        </h2>
                        <p style={{ fontSize: 12, color: '#94A3B8', margin: 0 }}>
                            Monitoreo de bienestar preventivo basado en el Check-in diario.
                        </p>
                    </div>
                </div>
                <SemaforoDepartamentos />
            </div>

            {/* Gráfica + Resumen de casos */}
            <div style={{ display: 'flex', gap: 20, marginBottom: 24, alignItems: 'flex-start' }}>
                <GraficaTendencia />
                <ResumenCasos />
            </div>

            {/* Tabla de alertas */}
            <TablaAlertas />

        </div>
    );
}

export default DashboardAdmin;
