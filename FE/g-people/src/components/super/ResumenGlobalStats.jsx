import { useState, useEffect } from 'react';
import { getEmpresas } from '../../services/empresaService';
import { getResumen } from '../../services/casoEscaladoService';
import { getDashboard } from '../../services/registroEmocionalService';

const STATS = [
    { key: 'empresas',   label: 'Empresas Activas',    icono: '🏢', color: '#7C3AED', bg: '#EDE9FE' },
    { key: 'pendientes', label: 'Casos Pendientes',     icono: '🔴', color: '#EF4444', bg: '#FEF2F2' },
    { key: 'atendidos',  label: 'Casos En Proceso',     icono: '🟡', color: '#F59E0B', bg: '#FFFBEB' },
    { key: 'registros',  label: 'Registros (7 días)',   icono: '📊', color: '#22C55E', bg: '#F0FDF4' },
];

function ResumenGlobalStats() {
    const [datos, setDatos] = useState({ empresas: 0, pendientes: 0, atendidos: 0, registros: 0 });
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        const hoy = new Date();
        const inicio = new Date(hoy);
        inicio.setDate(inicio.getDate() - 7);

        Promise.all([
            getEmpresas().catch(() => []),
            getResumen().catch(() => ({ pendientes: 0, atendidos: 0, cerrados: 0 })),
            getDashboard({
                fecha_inicio: inicio.toISOString().split('T')[0],
                fecha_fin: hoy.toISOString().split('T')[0]
            }).catch(() => ({ total_registros: 0 }))
        ]).then(([empresas, resumen, dashboard]) => {
            setDatos({
                empresas: empresas.length,
                pendientes: resumen.pendientes || 0,
                atendidos: resumen.atendidos || 0,
                registros: dashboard.total_registros || 0
            });
        }).finally(() => setCargando(false));
    }, []);

    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 28 }}>
            {STATS.map(({ key, label, icono, color, bg }) => (
                <div key={key} style={{
                    background: '#fff', borderRadius: 12, padding: '20px 24px',
                    border: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', gap: 16
                }}>
                    <div style={{
                        width: 44, height: 44, borderRadius: 12, background: bg,
                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0
                    }}>
                        {icono}
                    </div>
                    <div>
                        <p style={{ margin: '0 0 2px', fontSize: 11, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 0.5, fontWeight: 600 }}>
                            {label}
                        </p>
                        <p style={{ margin: 0, fontSize: 24, fontWeight: 800, color: '#1E293B' }}>
                            {cargando ? '—' : String(datos[key]).padStart(2, '0')}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default ResumenGlobalStats;
