import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCasos, actualizarEstado } from '../../services/casoEscaladoService';
import { getUsuarioLocal } from '../../services/authService';

const ESTADO_BADGE = {
    pendiente: { label: 'Pendiente', color: '#EF4444', bg: '#FEF2F2' },
    atendido:  { label: 'En proceso', color: '#F59E0B', bg: '#FFFBEB' },
    cerrado:   { label: 'Cerrado',    color: '#22C55E', bg: '#F0FDF4' },
};

const TIPO_BADGE = {
    pulsework: { label: 'PulseWork', color: '#7C3AED', bg: '#EDE9FE' },
    chatbot:   { label: 'Chatbot',   color: '#2563EB', bg: '#DBEAFE' },
};

function TablaAlertas() {
    const [casos, setCasos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [actualizando, setActualizando] = useState(null);
    const navigate = useNavigate();
    const usuario = getUsuarioLocal();

    const cargar = () => {
        getCasos({ empresa_id: usuario?.empresa_id })
            .then(setCasos)
            .catch(() => setCasos([]))
            .finally(() => setCargando(false));
    };

    useEffect(() => { cargar(); }, []);

    const handleCambioEstado = async (id, nuevoEstado) => {
        setActualizando(id);
        try {
            await actualizarEstado(id, nuevoEstado);
            cargar();
        } catch {
        } finally {
            setActualizando(null);
        }
    };

    const formatFecha = (fecha) =>
        new Date(fecha).toLocaleDateString('es-CR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

    return (
        <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #E2E8F0', overflow: 'hidden' }}>
            <div style={{ padding: '16px 24px', borderBottom: '1px solid #F1F5F9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: '#1E293B' }}>
                    Historial de Alertas Recientes
                </h3>
                <button onClick={() => navigate('/admin/casos')} style={{
                    background: 'none', border: 'none', fontSize: 12, color: '#64748B', cursor: 'pointer', fontWeight: 500
                }}>
                    Ver todos →
                </button>
            </div>

            {cargando ? (
                <div style={{ padding: 32, textAlign: 'center' }}>
                    <p style={{ color: '#94A3B8', fontSize: 13 }}>Cargando alertas...</p>
                </div>
            ) : casos.length === 0 ? (
                <div style={{ padding: 32, textAlign: 'center' }}>
                    <p style={{ color: '#94A3B8', fontSize: 13, margin: 0 }}>No hay casos registrados.</p>
                </div>
            ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ background: '#F8FAFC' }}>
                            {['Tipo', 'Descripción', 'Prioridad', 'Estado', 'Acción'].map(h => (
                                <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                                    {h}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {casos.slice(0, 8).map((caso, i) => {
                            const estadoBadge = ESTADO_BADGE[caso.estado] || ESTADO_BADGE.pendiente;
                            const tipoBadge = TIPO_BADGE[caso.tipo] || TIPO_BADGE.chatbot;
                            return (
                                <tr key={caso.id} style={{ borderTop: '1px solid #F1F5F9', background: i % 2 === 0 ? '#fff' : '#FAFAFA' }}>
                                    <td style={{ padding: '12px 16px' }}>
                                        <span style={{ fontSize: 11, fontWeight: 600, color: tipoBadge.color, background: tipoBadge.bg, padding: '3px 8px', borderRadius: 20 }}>
                                            {tipoBadge.label}
                                        </span>
                                    </td>
                                    <td style={{ padding: '12px 16px', maxWidth: 280 }}>
                                        <p style={{ margin: 0, fontSize: 13, color: '#1E293B', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                            {caso.descripcion}
                                        </p>
                                        <p style={{ margin: '2px 0 0', fontSize: 11, color: '#94A3B8' }}>{formatFecha(caso.createdAt)}</p>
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
                                    <td style={{ padding: '12px 16px' }}>
                                        {caso.estado === 'pendiente' && (
                                            <button
                                                onClick={() => handleCambioEstado(caso.id, 'atendido')}
                                                disabled={actualizando === caso.id}
                                                style={{
                                                    padding: '6px 12px', background: '#1E293B', color: '#fff',
                                                    border: 'none', borderRadius: 6, fontSize: 12, fontWeight: 600,
                                                    cursor: actualizando === caso.id ? 'not-allowed' : 'pointer',
                                                    opacity: actualizando === caso.id ? 0.6 : 1
                                                }}>
                                                {actualizando === caso.id ? '...' : 'Atender'}
                                            </button>
                                        )}
                                        {caso.estado === 'atendido' && (
                                            <button
                                                onClick={() => handleCambioEstado(caso.id, 'cerrado')}
                                                disabled={actualizando === caso.id}
                                                style={{
                                                    padding: '6px 12px', background: '#F0FDF4', color: '#16A34A',
                                                    border: '1px solid #BBF7D0', borderRadius: 6, fontSize: 12, fontWeight: 600,
                                                    cursor: actualizando === caso.id ? 'not-allowed' : 'pointer'
                                                }}>
                                                Cerrar
                                            </button>
                                        )}
                                        {caso.estado === 'cerrado' && (
                                            <span style={{ fontSize: 12, color: '#94A3B8' }}>—</span>
                                        )}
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

export default TablaAlertas;
