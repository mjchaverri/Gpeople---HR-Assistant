import { useState, useEffect } from 'react';
import { getDashboard } from '../../services/registroEmocionalService';
import { getUsuarioLocal } from '../../services/authService';

const MESES = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

function GraficaTendencia() {
    const [periodo, setPeriodo] = useState('semanal');
    const [tendencia, setTendencia] = useState([]);
    const [stats, setStats] = useState({ participacion: 0, nps: 0 });
    const [cargando, setCargando] = useState(true);
    const usuario = getUsuarioLocal();

    useEffect(() => {
        const hoy = new Date();
        const diasAtras = periodo === 'semanal' ? 7 : 30;
        const inicio = new Date(hoy);
        inicio.setDate(inicio.getDate() - diasAtras);

        getDashboard({
            empresa_id: usuario?.empresa_id,
            fecha_inicio: inicio.toISOString().split('T')[0],
            fecha_fin: hoy.toISOString().split('T')[0]
        })
            .then((data) => {
                setTendencia(data.tendencia || []);
                const total = data.total_registros || 0;
                const positivos = (data.distribucion?.muy_bien || 0) + (data.distribucion?.bien || 0);
                setStats({
                    participacion: total > 0 ? Math.round((positivos / total) * 100) : 0,
                    nps: total
                });
            })
            .catch(() => setTendencia([]))
            .finally(() => setCargando(false));
    }, [periodo]);

    const maxTotal = Math.max(...tendencia.map(d => d.total), 1);

    const formatFecha = (fecha) => {
        const d = new Date(fecha);
        return periodo === 'semanal'
            ? d.toLocaleDateString('es-CR', { weekday: 'short', day: 'numeric' })
            : `${d.getDate()} ${MESES[d.getMonth()]}`;
    };

    return (
        <div style={{ background: '#fff', borderRadius: 12, padding: 24, border: '1px solid #E2E8F0', flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                <div>
                    <h3 style={{ margin: '0 0 4px', fontSize: 15, fontWeight: 700, color: '#1E293B' }}>
                        Tendencia de Salud Emocional
                    </h3>
                    <p style={{ margin: 0, fontSize: 12, color: '#94A3B8' }}>
                        Histórico de los últimos {periodo === 'semanal' ? '7 días' : '30 días'} agregados.
                    </p>
                </div>
                <div style={{ display: 'flex', background: '#F1F5F9', borderRadius: 8, padding: 3, gap: 2 }}>
                    {[['semanal', 'Semanal'], ['mensual', 'Mensual']].map(([v, label]) => (
                        <button key={v} onClick={() => setPeriodo(v)} style={{
                            padding: '6px 14px', borderRadius: 6, border: 'none', fontSize: 12,
                            fontWeight: 600, cursor: 'pointer',
                            background: periodo === v ? '#1E293B' : 'transparent',
                            color: periodo === v ? '#fff' : '#64748B'
                        }}>
                            {label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Gráfica de barras */}
            <div style={{ minHeight: 180, display: 'flex', alignItems: 'flex-end', gap: 8, padding: '16px 0', borderBottom: '1px solid #F1F5F9' }}>
                {cargando ? (
                    <p style={{ color: '#94A3B8', fontSize: 13 }}>Cargando datos...</p>
                ) : tendencia.length === 0 ? (
                    <p style={{ color: '#94A3B8', fontSize: 13 }}>Sin datos para este período.</p>
                ) : (
                    tendencia.map((d, i) => {
                        const alturaPct = (d.total / maxTotal) * 100;
                        const positivosPct = d.total > 0 ? (d.positivos / d.total) * 100 : 0;
                        return (
                            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                                <div style={{ width: '100%', height: 140, display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
                                    <div title={`${d.total} registros`} style={{
                                        width: '70%', height: `${Math.max(alturaPct, 4)}%`,
                                        background: positivosPct >= 70 ? '#22C55E' : positivosPct >= 40 ? '#F59E0B' : '#EF4444',
                                        borderRadius: '4px 4px 0 0', transition: 'height 0.4s ease',
                                        opacity: 0.85
                                    }} />
                                </div>
                                <span style={{ fontSize: 10, color: '#94A3B8', textAlign: 'center', whiteSpace: 'nowrap' }}>
                                    {formatFecha(d.fecha)}
                                </span>
                            </div>
                        );
                    })
                )}
            </div>

            {/* Stats debajo */}
            <div style={{ display: 'flex', gap: 32, paddingTop: 16 }}>
                <div>
                    <p style={{ margin: '0 0 2px', fontSize: 11, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 0.5 }}>Participación</p>
                    <p style={{ margin: 0, fontSize: 18, fontWeight: 800, color: '#1E293B' }}>{stats.participacion}%</p>
                </div>
                <div>
                    <p style={{ margin: '0 0 2px', fontSize: 11, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 0.5 }}>Total registros</p>
                    <p style={{ margin: 0, fontSize: 18, fontWeight: 800, color: '#1E293B' }}>{stats.nps}</p>
                </div>
            </div>
        </div>
    );
}

export default GraficaTendencia;
