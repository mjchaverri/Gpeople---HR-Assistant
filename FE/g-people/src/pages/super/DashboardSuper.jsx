import { useState } from 'react';
import ResumenGlobalStats from '../../components/super/ResumenGlobalStats';
import ListaEmpresas from '../../components/super/ListaEmpresas';
import TablaAlertasGlobal from '../../components/super/TablaAlertasGlobal';
import ModalDetalleEmpresa from '../../components/super/ModalDetalleEmpresa';

function DashboardSuper() {
    const [empresaSeleccionada, setEmpresaSeleccionada] = useState(null);
    const ahora = new Date().toLocaleString('es-CR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

    return (
        <div style={{ padding: 32 }}>

            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
                <div>
                    <h1 style={{ fontSize: 22, fontWeight: 800, color: '#1E293B', margin: '0 0 4px' }}>
                        Panel de Control Global
                    </h1>
                    <p style={{ fontSize: 13, color: '#94A3B8', margin: 0 }}>
                        Última actualización: {ahora}
                    </p>
                </div>
                <div style={{
                    padding: '8px 16px', background: '#EDE9FE', color: '#7C3AED',
                    borderRadius: 8, fontSize: 12, fontWeight: 700
                }}>
                    Super Admin
                </div>
            </div>

            {/* Stats globales */}
            <ResumenGlobalStats />

            {/* Portfolio de empresas */}
            <div style={{ marginBottom: 28 }}>
                <div style={{ marginBottom: 14 }}>
                    <h2 style={{ fontSize: 15, fontWeight: 700, color: '#1E293B', margin: '0 0 2px' }}>
                        Portfolio de Empresas
                    </h2>
                    <p style={{ fontSize: 12, color: '#94A3B8', margin: 0 }}>
                        Estado de bienestar y actividad por empresa en los últimos 7 días.
                    </p>
                </div>
                <ListaEmpresas onVerDetalle={setEmpresaSeleccionada} />
            </div>

            {/* Tabla de alertas globales */}
            <TablaAlertasGlobal />

            {/* Modal detalle empresa */}
            {empresaSeleccionada && (
                <ModalDetalleEmpresa
                    empresa={empresaSeleccionada}
                    onCerrar={() => setEmpresaSeleccionada(null)}
                />
            )}

        </div>
    );
}

export default DashboardSuper;
