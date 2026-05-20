import { useState, useEffect } from 'react';
import { getDashboard } from '../../services/registroEmocionalService';
import { getResumen } from '../../services/casoEscaladoService';

const TENDENCIA = {
    sube:   { icono: '↑', color: '#22C55E', label: 'Mejorando' },
    baja:   { icono: '↓', color: '#EF4444', label: 'Deteriorando' },
    estable:{ icono: '→', color: '#F59E0B', label: 'Estable' },
};

function calcularTendencia(tendencia) {
    if (!tendencia || tendencia.length < 2) return 'estable';
    const mitad = Math.floor(tendencia.length / 2);
    const primera = tendencia.slice(0, mitad);
    const segunda = tendencia.slice(mitad);
    const promPrimera = primera.reduce((s, d) => s + (d.total > 0 ? (d.positivos / d.total) : 0), 0) / primera.length;
    const promSegunda = segunda.reduce((s, d) => s + (d.total > 0 ? (d.positivos / d.total) : 0), 0) / segunda.length;
    const diff = promSegunda - promPrimera;
    if (diff > 0.05) return 'sube';
    if (diff < -0.05) return 'baja';
    return 'estable';
}

function TarjetaEmpresa({ empresa, onVerDetalle }) {
    const [stats, setStats] = useState(null);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        const hoy = new Date();
        const inicio = new Date(hoy);
        inicio.setDate(inicio.getDate() - 7);

        Promise.all([
            getDashboard({
                empresa_id: empresa.id,
                fecha_inicio: inicio.toISOString().split('T')[0],
                fecha_fin: hoy.toISOString().split('T')[0]
            }).catch(() => null),
            getResumen(empresa.id).catch(() => ({ pendientes: 0 }))
        ]).then(([dashboard, resumen]) => {
            if (!dashboard) { setCargando(false); return; }
            const total = dashboard.total_registros || 0;
            const positivos = (dashboard.distribucion?.muy_bien || 0) + (dashboard.distribucion?.bien || 0);
            const bienestar = total > 0 ? Math.round((positivos / total) * 100) : 0;
            const tendenciaKey = calcularTendencia(dashboard.tendencia);
            setStats({
                bienestar,
                registros: total,
                pendientes: resumen.pendientes || 0,
                tendencia: tendenciaKey
            });
        }).finally(() => setCargando(false));
    }, [empresa.id]);

    const semaforo = stats
        ? stats.bienestar >= 70 ? '#22C55E' : stats.bienestar >= 40 ? '#F59E0B' : '#EF4444'
        : '#E2E8F0';

    const tendenciaData = stats ? TENDENCIA[stats.tendencia] : null;

    return (
        <div style={{
            background: '#fff', borderRadius: 14, border: '1px solid #E2E8F0',
            padding: 24, display: 'flex', flexDirection: 'column', gap: 16,
            transition: 'box-shadow 0.2s', cursor: 'default'
        }}>
            {/* Header empresa */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{
                        width: 40, height: 40, borderRadius: 10, background: '#F1F5F9',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0
                    }}>
                        🏢
                    </div>
                    <div>
                        <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: '#1E293B' }}>{empresa.nombre}</p>
                        <p style={{ margin: 0, fontSize: 11, color: empresa.activa ? '#22C55E' : '#94A3B8' }}>
                            {empresa.activa ? '● Activa' : '○ Inactiva'}
                        </p>
                    </div>
                </div>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: semaforo, marginTop: 4, flexShrink: 0 }} />
            </div>

            {/* Stats */}
            {cargando ? (
                <div style={{ height: 56, background: '#F8FAFC', borderRadius: 8 }} />
            ) : stats ? (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    <div style={{ background: '#F8FAFC', borderRadius: 10, padding: '10px 14px' }}>
                        <p style={{ margin: '0 0 2px', fontSize: 10, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 0.5, fontWeight: 600 }}>Bienestar</p>
                        <p style={{ margin: 0, fontSize: 20, fontWeight: 800, color: semaforo }}>{stats.bienestar}%</p>
                    </div>
                    <div style={{ background: '#F8FAFC', borderRadius: 10, padding: '10px 14px' }}>
                        <p style={{ margin: '0 0 2px', fontSize: 10, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 0.5, fontWeight: 600 }}>Registros 7d</p>
                        <p style={{ margin: 0, fontSize: 20, fontWeight: 800, color: '#1E293B' }}>{stats.registros}</p>
                    </div>
                </div>
            ) : (
                <p style={{ margin: 0, fontSize: 12, color: '#94A3B8' }}>Sin datos aún</p>
            )}

            {/* Footer */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 4, borderTop: '1px solid #F1F5F9' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    {stats && tendenciaData && (
                        <span style={{ fontSize: 12, fontWeight: 600, color: tendenciaData.color }}>
                            {tendenciaData.icono} {tendenciaData.label}
                        </span>
                    )}
                    {stats && stats.pendientes > 0 && (
                        <span style={{ fontSize: 11, fontWeight: 600, color: '#EF4444', background: '#FEF2F2', padding: '2px 8px', borderRadius: 20 }}>
                            {stats.pendientes} pendiente{stats.pendientes !== 1 ? 's' : ''}
                        </span>
                    )}
                </div>
                <button
                    onClick={() => onVerDetalle(empresa)}
                    style={{
                        padding: '6px 14px', background: '#1E293B', color: '#fff',
                        border: 'none', borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: 'pointer'
                    }}>
                    Ver detalle →
                </button>
            </div>
        </div>
    );
}

export default TarjetaEmpresa;
