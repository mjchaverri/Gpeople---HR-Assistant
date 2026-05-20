import { useState } from 'react';
import { actualizarEstado } from '../../../services/casoEscaladoService';

const ESTADO_BADGE = {
    pendiente: { label: 'Pendiente', color: '#EF4444', bg: '#FEF2F2' },
    atendido:  { label: 'En proceso', color: '#F59E0B', bg: '#FFFBEB' },
    cerrado:   { label: 'Cerrado',    color: '#22C55E', bg: '#F0FDF4' },
};

const TIPO_BADGE = {
    pulsework: { label: 'PulseWork', color: '#7C3AED', bg: '#EDE9FE' },
    chatbot:   { label: 'Chatbot',   color: '#2563EB', bg: '#DBEAFE' },
};

function ModalDetalleCaso({ caso, onCerrar, onActualizado }) {
    const [actualizando, setActualizando] = useState(false);
    const estadoBadge = ESTADO_BADGE[caso.estado] || ESTADO_BADGE.pendiente;
    const tipoBadge = TIPO_BADGE[caso.tipo] || TIPO_BADGE.chatbot;

    const formatFecha = (fecha) =>
        new Date(fecha).toLocaleDateString('es-CR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });

    const handleEstado = async (nuevoEstado) => {
        setActualizando(true);
        try {
            await actualizarEstado(caso.id, nuevoEstado);
            onActualizado();
        } catch {
        } finally {
            setActualizando(false);
        }
    };

    const contexto = caso.contexto || {};

    return (
        <div
            onClick={onCerrar}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 24 }}>
            <div
                onClick={e => e.stopPropagation()}
                style={{ background: '#fff', borderRadius: 16, width: '100%', maxWidth: 580, maxHeight: '85vh', overflow: 'auto', boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}>

                {/* Header */}
                <div style={{ padding: '24px 28px', borderBottom: '1px solid #F1F5F9', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
                        <span style={{ fontSize: 12, fontWeight: 600, color: tipoBadge.color, background: tipoBadge.bg, padding: '4px 10px', borderRadius: 20 }}>
                            {tipoBadge.label}
                        </span>
                        <span style={{ fontSize: 12, fontWeight: 600, color: estadoBadge.color, background: estadoBadge.bg, padding: '4px 10px', borderRadius: 20 }}>
                            ● {estadoBadge.label}
                        </span>
                        <span style={{ fontSize: 11, color: '#94A3B8' }}>#{caso.id}</span>
                    </div>
                    <button onClick={onCerrar} style={{ width: 36, height: 36, borderRadius: 8, background: '#F1F5F9', border: 'none', fontSize: 18, cursor: 'pointer', color: '#64748B', flexShrink: 0 }}>×</button>
                </div>

                <div style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 20 }}>

                    {/* Descripción */}
                    <div>
                        <p style={{ margin: '0 0 8px', fontSize: 11, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 0.5 }}>Descripción</p>
                        <p style={{ margin: 0, fontSize: 14, color: '#1E293B', lineHeight: 1.6, background: '#F8FAFC', borderRadius: 10, padding: '14px 16px' }}>
                            {caso.descripcion}
                        </p>
                    </div>

                    {/* Fecha */}
                    <div>
                        <p style={{ margin: '0 0 4px', fontSize: 11, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 0.5 }}>Fecha de escalación</p>
                        <p style={{ margin: 0, fontSize: 13, color: '#64748B' }}>{formatFecha(caso.createdAt)}</p>
                    </div>

                    {/* Contexto del caso */}
                    {Object.keys(contexto).length > 0 && (
                        <div>
                            <p style={{ margin: '0 0 10px', fontSize: 11, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 0.5 }}>Contexto</p>
                            <div style={{ background: '#F8FAFC', borderRadius: 10, padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                                {contexto.pregunta && (
                                    <div>
                                        <span style={{ fontSize: 11, fontWeight: 600, color: '#94A3B8' }}>Consulta original:</span>
                                        <p style={{ margin: '4px 0 0', fontSize: 13, color: '#1E293B' }}>{contexto.pregunta}</p>
                                    </div>
                                )}
                                {contexto.estado_emocional && (
                                    <div>
                                        <span style={{ fontSize: 11, fontWeight: 600, color: '#94A3B8' }}>Estado emocional:</span>
                                        <p style={{ margin: '4px 0 0', fontSize: 13, color: '#1E293B', textTransform: 'capitalize' }}>{contexto.estado_emocional}</p>
                                    </div>
                                )}
                                {contexto.dias_consecutivos && (
                                    <div>
                                        <span style={{ fontSize: 11, fontWeight: 600, color: '#94A3B8' }}>Días consecutivos negativos:</span>
                                        <p style={{ margin: '4px 0 0', fontSize: 13, color: '#EF4444', fontWeight: 700 }}>{contexto.dias_consecutivos} días</p>
                                    </div>
                                )}
                                {contexto.comentario && (
                                    <div>
                                        <span style={{ fontSize: 11, fontWeight: 600, color: '#94A3B8' }}>Comentario:</span>
                                        <p style={{ margin: '4px 0 0', fontSize: 13, color: '#1E293B', fontStyle: 'italic' }}>"{contexto.comentario}"</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Acciones */}
                    {caso.estado !== 'cerrado' && (
                        <div style={{ display: 'flex', gap: 10, paddingTop: 4, borderTop: '1px solid #F1F5F9' }}>
                            {caso.estado === 'pendiente' && (
                                <button
                                    onClick={() => handleEstado('atendido')}
                                    disabled={actualizando}
                                    style={{ flex: 1, padding: '11px', background: '#1E293B', color: '#fff', border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: actualizando ? 'not-allowed' : 'pointer', opacity: actualizando ? 0.7 : 1 }}>
                                    {actualizando ? '...' : 'Marcar como En Proceso'}
                                </button>
                            )}
                            {caso.estado === 'atendido' && (
                                <button
                                    onClick={() => handleEstado('cerrado')}
                                    disabled={actualizando}
                                    style={{ flex: 1, padding: '11px', background: '#F0FDF4', color: '#16A34A', border: '1.5px solid #BBF7D0', borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: actualizando ? 'not-allowed' : 'pointer' }}>
                                    {actualizando ? '...' : 'Cerrar Caso'}
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ModalDetalleCaso;
