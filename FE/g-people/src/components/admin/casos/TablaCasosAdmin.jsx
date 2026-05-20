import { useState, useEffect } from 'react';
import { getCasos } from '../../../services/casoEscaladoService';
import { getUsuarioLocal } from '../../../services/authService';

const ESTADO_BADGE = {
    pendiente: { label: 'Pendiente', color: '#EF4444', bg: '#FEF2F2' },
    atendido:  { label: 'En proceso', color: '#F59E0B', bg: '#FFFBEB' },
    cerrado:   { label: 'Cerrado',    color: '#22C55E', bg: '#F0FDF4' },
};

const TIPO_BADGE = {
    pulsework: { label: 'PulseWork', color: '#7C3AED', bg: '#EDE9FE' },
    chatbot:   { label: 'Chatbot',   color: '#2563EB', bg: '#DBEAFE' },
};

function TablaCasosAdmin({ onVerDetalle, recarga }) {
    const [casos, setCasos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [filtroEstado, setFiltroEstado] = useState('todos');
    const [filtroTipo, setFiltroTipo] = useState('todos');
    const usuario = getUsuarioLocal();

    const cargar = () => {
        setCargando(true);
        getCasos({ empresa_id: usuario?.empresa_id })
            .then(setCasos)
            .catch(() => setCasos([]))
            .finally(() => setCargando(false));
    };

    useEffect(() => { cargar(); }, [recarga]);

    const formatFecha = (fecha) =>
        new Date(fecha).toLocaleDateString('es-CR', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

    const casosFiltrados = casos.filter(c => {
        const porEstado = filtroEstado === 'todos' || c.estado === filtroEstado;
        const porTipo = filtroTipo === 'todos' || c.tipo === filtroTipo;
        return porEstado && porTipo;
    });

    const conteo = { todos: casos.length, pendiente: 0, atendido: 0, cerrado: 0 };
    casos.forEach(c => { if (conteo[c.estado] !== undefined) conteo[c.estado]++; });

    return (
        <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #E2E8F0', overflow: 'hidden' }}>
            <div style={{ padding: '16px 24px', borderBottom: '1px solid #F1F5F9' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
                    <div>
                        <h3 style={{ margin: '0 0 2px', fontSize: 15, fontWeight: 700, color: '#1E293B' }}>Gestor de Casos</h3>
                        <p style={{ margin: 0, fontSize: 12, color: '#94A3B8' }}>{casos.length} caso{casos.length !== 1 ? 's' : ''} en total</p>
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                        <select
                            value={filtroTipo}
                            onChange={e => setFiltroTipo(e.target.value)}
                            style={{ padding: '7px 12px', border: '1.5px solid #E2E8F0', borderRadius: 8, fontSize: 12, fontWeight: 600, color: '#64748B', background: '#fff', cursor: 'pointer' }}>
                            <option value="todos">Todos los tipos</option>
                            <option value="pulsework">PulseWork</option>
                            <option value="chatbot">Chatbot</option>
                        </select>
                    </div>
                </div>
                <div style={{ display: 'flex', background: '#F1F5F9', borderRadius: 8, padding: 3, gap: 2, width: 'fit-content' }}>
                    {[['todos', `Todos (${conteo.todos})`], ['pendiente', `Pendientes (${conteo.pendiente})`], ['atendido', `En proceso (${conteo.atendido})`], ['cerrado', `Cerrados (${conteo.cerrado})`]].map(([v, label]) => (
                        <button key={v} onClick={() => setFiltroEstado(v)} style={{
                            padding: '5px 14px', borderRadius: 6, border: 'none', fontSize: 12,
                            fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap',
                            background: filtroEstado === v ? '#1E293B' : 'transparent',
                            color: filtroEstado === v ? '#fff' : '#64748B'
                        }}>
                            {label}
                        </button>
                    ))}
                </div>
            </div>

            {cargando ? (
                <div style={{ padding: 40, textAlign: 'center' }}>
                    <p style={{ color: '#94A3B8', fontSize: 13 }}>Cargando casos...</p>
                </div>
            ) : casosFiltrados.length === 0 ? (
                <div style={{ padding: 40, textAlign: 'center' }}>
                    <p style={{ color: '#94A3B8', fontSize: 13, margin: 0 }}>No hay casos para este filtro.</p>
                </div>
            ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ background: '#F8FAFC' }}>
                            {['Tipo', 'Descripción', 'Prioridad', 'Estado', 'Fecha', 'Acción'].map(h => (
                                <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                                    {h}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {casosFiltrados.map((caso, i) => {
                            const estadoBadge = ESTADO_BADGE[caso.estado] || ESTADO_BADGE.pendiente;
                            const tipoBadge = TIPO_BADGE[caso.tipo] || TIPO_BADGE.chatbot;
                            return (
                                <tr
                                    key={caso.id}
                                    onClick={() => onVerDetalle(caso)}
                                    style={{ borderTop: '1px solid #F1F5F9', background: i % 2 === 0 ? '#fff' : '#FAFAFA', cursor: 'pointer' }}>
                                    <td style={{ padding: '12px 16px' }}>
                                        <span style={{ fontSize: 11, fontWeight: 600, color: tipoBadge.color, background: tipoBadge.bg, padding: '3px 8px', borderRadius: 20 }}>
                                            {tipoBadge.label}
                                        </span>
                                    </td>
                                    <td style={{ padding: '12px 16px', maxWidth: 300 }}>
                                        <p style={{ margin: 0, fontSize: 13, color: '#1E293B', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                            {caso.descripcion}
                                        </p>
                                    </td>
                                    <td style={{ padding: '12px 16px' }}>
                                        <span style={{
                                            fontSize: 11, fontWeight: 700, padding: '3px 8px', borderRadius: 20,
                                            color: caso.estado === 'pendiente' ? '#EF4444' : '#F59E0B',
                                            background: caso.estado === 'pendiente' ? '#FEF2F2' : '#FFFBEB'
                                        }}>
                                            {caso.estado === 'pendiente' ? 'CRÍTICA' : 'MEDIA'}
                                        </span>
                                    </td>
                                    <td style={{ padding: '12px 16px' }}>
                                        <span style={{ fontSize: 11, fontWeight: 600, color: estadoBadge.color, background: estadoBadge.bg, padding: '3px 8px', borderRadius: 20 }}>
                                            ● {estadoBadge.label}
                                        </span>
                                    </td>
                                    <td style={{ padding: '12px 16px', whiteSpace: 'nowrap' }}>
                                        <span style={{ fontSize: 11, color: '#94A3B8' }}>{formatFecha(caso.createdAt)}</span>
                                    </td>
                                    <td style={{ padding: '12px 16px' }} onClick={e => e.stopPropagation()}>
                                        <button
                                            onClick={() => onVerDetalle(caso)}
                                            style={{ padding: '5px 12px', background: '#F8FAFC', color: '#1E293B', border: '1.5px solid #E2E8F0', borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
                                            Ver →
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default TablaCasosAdmin;
