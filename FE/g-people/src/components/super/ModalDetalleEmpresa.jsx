import { useState, useEffect } from 'react';
import { getSemaforoDepartamentos, getDashboard } from '../../services/registroEmocionalService';
import { getResumen } from '../../services/casoEscaladoService';

const CONFIG_SEMAFORO = {
    saludable:  { label: 'Saludable',   color: '#22C55E', bg: '#F0FDF4' },
    observacion:{ label: 'Observación', color: '#F59E0B', bg: '#FFFBEB' },
    alerta:     { label: 'Alerta',      color: '#EF4444', bg: '#FEF2F2' },
};

function ModalDetalleEmpresa({ empresa, onCerrar }) {
    const [deptos, setDeptos] = useState([]);
    const [resumen, setResumen] = useState(null);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        const hoy = new Date();
        const inicio = new Date(hoy);
        inicio.setDate(inicio.getDate() - 7);

        Promise.all([
            getSemaforoDepartamentos(empresa.id).catch(() => []),
            getResumen(empresa.id).catch(() => ({ pendientes: 0, atendidos: 0, cerrados: 0 })),
            getDashboard({
                empresa_id: empresa.id,
                fecha_inicio: inicio.toISOString().split('T')[0],
                fecha_fin: hoy.toISOString().split('T')[0]
            }).catch(() => null)
        ]).then(([depts, res, dashboard]) => {
            setDeptos(depts);
            const total = dashboard?.total_registros || 0;
            const positivos = (dashboard?.distribucion?.muy_bien || 0) + (dashboard?.distribucion?.bien || 0);
            setResumen({
                pendientes: res.pendientes || 0,
                atendidos: res.atendidos || 0,
                cerrados: res.cerrados || 0,
                bienestar: total > 0 ? Math.round((positivos / total) * 100) : 0,
                registros: total
            });
        }).finally(() => setCargando(false));
    }, [empresa.id]);

    return (
        <div
            onClick={onCerrar}
            style={{
                position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                zIndex: 1000, padding: 24
            }}>
            <div
                onClick={e => e.stopPropagation()}
                style={{
                    background: '#fff', borderRadius: 16, width: '100%', maxWidth: 700,
                    maxHeight: '85vh', overflow: 'auto', boxShadow: '0 20px 60px rgba(0,0,0,0.2)'
                }}>

                {/* Header */}
                <div style={{ padding: '24px 28px', borderBottom: '1px solid #F1F5F9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                        <div style={{ width: 44, height: 44, borderRadius: 12, background: '#F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>
                            🏢
                        </div>
                        <div>
                            <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800, color: '#1E293B' }}>{empresa.nombre}</h2>
                            <p style={{ margin: 0, fontSize: 12, color: empresa.activa ? '#22C55E' : '#94A3B8' }}>
                                {empresa.activa ? '● Empresa activa' : '○ Empresa inactiva'}
                            </p>
                        </div>
                    </div>
                    <button onClick={onCerrar} style={{
                        width: 36, height: 36, borderRadius: 8, background: '#F1F5F9',
                        border: 'none', fontSize: 18, cursor: 'pointer', color: '#64748B',
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                        ×
                    </button>
                </div>

                {cargando ? (
                    <div style={{ padding: 48, textAlign: 'center' }}>
                        <p style={{ color: '#94A3B8', fontSize: 14 }}>Cargando datos de la empresa...</p>
                    </div>
                ) : (
                    <div style={{ padding: 28 }}>

                        {/* Stats de resumen */}
                        {resumen && (
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, marginBottom: 28 }}>
                                {[
                                    { label: 'Bienestar', valor: `${resumen.bienestar}%`, color: resumen.bienestar >= 70 ? '#22C55E' : resumen.bienestar >= 40 ? '#F59E0B' : '#EF4444' },
                                    { label: 'Registros 7d', valor: resumen.registros, color: '#1E293B' },
                                    { label: 'Pendientes', valor: resumen.pendientes, color: '#EF4444' },
                                    { label: 'En proceso', valor: resumen.atendidos, color: '#F59E0B' },
                                    { label: 'Cerrados', valor: resumen.cerrados, color: '#22C55E' },
                                ].map(({ label, valor, color }) => (
                                    <div key={label} style={{ background: '#F8FAFC', borderRadius: 10, padding: '12px 14px', textAlign: 'center' }}>
                                        <p style={{ margin: '0 0 4px', fontSize: 10, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 0.5, fontWeight: 600 }}>{label}</p>
                                        <p style={{ margin: 0, fontSize: 20, fontWeight: 800, color }}>{valor}</p>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Semáforo departamentos */}
                        <div>
                            <h3 style={{ margin: '0 0 14px', fontSize: 14, fontWeight: 700, color: '#1E293B' }}>
                                Estado por Departamento
                            </h3>
                            {deptos.length === 0 ? (
                                <div style={{ background: '#F8FAFC', borderRadius: 10, padding: 24, textAlign: 'center', border: '1.5px dashed #E2E8F0' }}>
                                    <p style={{ color: '#94A3B8', fontSize: 13, margin: 0 }}>No hay registros por departamento aún.</p>
                                </div>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                                    {deptos.map((item, i) => {
                                        const cfg = CONFIG_SEMAFORO[item.semaforo] || CONFIG_SEMAFORO.observacion;
                                        const pct = item.total > 0 ? Math.round(((item.positivos || 0) / item.total) * 100) : 0;
                                        return (
                                            <div key={i} style={{
                                                display: 'flex', alignItems: 'center', gap: 14,
                                                background: '#F8FAFC', borderRadius: 10, padding: '12px 16px'
                                            }}>
                                                <div style={{
                                                    width: 10, height: 10, borderRadius: '50%',
                                                    background: cfg.color, flexShrink: 0
                                                }} />
                                                <div style={{ flex: 1 }}>
                                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                                                        <span style={{ fontSize: 13, fontWeight: 600, color: '#1E293B' }}>{item.departamento}</span>
                                                        <span style={{ fontSize: 11, fontWeight: 700, color: cfg.color, background: cfg.bg, padding: '2px 8px', borderRadius: 20 }}>
                                                            {cfg.label}
                                                        </span>
                                                    </div>
                                                    <div style={{ height: 6, background: '#E2E8F0', borderRadius: 3 }}>
                                                        <div style={{ height: '100%', width: `${pct}%`, background: cfg.color, borderRadius: 3, transition: 'width 0.4s ease' }} />
                                                    </div>
                                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
                                                        <span style={{ fontSize: 10, color: '#94A3B8' }}>{pct}% bienestar positivo</span>
                                                        <span style={{ fontSize: 10, color: '#94A3B8' }}>{item.total} registros</span>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ModalDetalleEmpresa;
