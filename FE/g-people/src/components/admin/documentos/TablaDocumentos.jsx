import { useState, useEffect } from 'react';
import { getDocumentos, toggleDocumento, eliminarDocumento } from '../../../services/documentoChatbotService';
import { getUsuarioLocal } from '../../../services/authService';

function TablaDocumentos({ recarga }) {
    const [documentos, setDocumentos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [toggling, setToggling] = useState(null);
    const [eliminando, setEliminando] = useState(null);
    const usuario = getUsuarioLocal();

    const cargar = () => {
        setCargando(true);
        getDocumentos(usuario?.empresa_id)
            .then(setDocumentos)
            .catch(() => setDocumentos([]))
            .finally(() => setCargando(false));
    };

    useEffect(() => { cargar(); }, [recarga]);

    const handleToggle = async (id) => {
        setToggling(id);
        try {
            await toggleDocumento(id);
            cargar();
        } catch {
        } finally {
            setToggling(null);
        }
    };

    const handleEliminar = async (id, nombre) => {
        if (!window.confirm(`¿Eliminar el documento "${nombre}"? Esta acción no se puede deshacer.`)) return;
        setEliminando(id);
        try {
            await eliminarDocumento(id);
            cargar();
        } catch {
        } finally {
            setEliminando(null);
        }
    };

    const formatFecha = (fecha) =>
        new Date(fecha).toLocaleDateString('es-CR', { day: 'numeric', month: 'short', year: 'numeric' });

    const formatTamaño = (bytes) => {
        if (!bytes) return '—';
        if (bytes < 1024) return `${bytes} B`;
        if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
        return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
    };

    return (
        <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #E2E8F0', overflow: 'hidden' }}>
            <div style={{ padding: '16px 24px', borderBottom: '1px solid #F1F5F9' }}>
                <h3 style={{ margin: '0 0 2px', fontSize: 15, fontWeight: 700, color: '#1E293B' }}>
                    Documentos del Chatbot
                </h3>
                <p style={{ margin: 0, fontSize: 12, color: '#94A3B8' }}>
                    {documentos.length} documento{documentos.length !== 1 ? 's' : ''} · Solo los activos son usados por el asistente
                </p>
            </div>

            {cargando ? (
                <div style={{ padding: 32, textAlign: 'center' }}>
                    <p style={{ color: '#94A3B8', fontSize: 13 }}>Cargando documentos...</p>
                </div>
            ) : documentos.length === 0 ? (
                <div style={{ padding: 40, textAlign: 'center', border: '1.5px dashed #E2E8F0', margin: 16, borderRadius: 10 }}>
                    <p style={{ fontSize: 28, margin: '0 0 8px' }}>📂</p>
                    <p style={{ color: '#94A3B8', fontSize: 13, margin: 0 }}>No hay documentos cargados aún.</p>
                    <p style={{ color: '#CBD5E1', fontSize: 12, margin: '4px 0 0' }}>Subí tu primer PDF para activar el chatbot.</p>
                </div>
            ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ background: '#F8FAFC' }}>
                            {['Documento', 'Fecha', 'Estado', 'Embeddings', 'Acciones'].map(h => (
                                <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                                    {h}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {documentos.map((doc, i) => (
                            <tr key={doc.id} style={{ borderTop: '1px solid #F1F5F9', background: i % 2 === 0 ? '#fff' : '#FAFAFA' }}>
                                <td style={{ padding: '12px 16px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                        <span style={{ fontSize: 18 }}>📄</span>
                                        <div>
                                            <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: '#1E293B' }}>{doc.nombre}</p>
                                            {doc.es_base_compartida && (
                                                <span style={{ fontSize: 10, color: '#7C3AED', background: '#EDE9FE', padding: '1px 6px', borderRadius: 10, fontWeight: 600 }}>Base compartida</span>
                                            )}
                                        </div>
                                    </div>
                                </td>
                                <td style={{ padding: '12px 16px' }}>
                                    <span style={{ fontSize: 12, color: '#64748B' }}>{formatFecha(doc.createdAt)}</span>
                                </td>
                                <td style={{ padding: '12px 16px' }}>
                                    <span style={{
                                        fontSize: 11, fontWeight: 600, padding: '3px 8px', borderRadius: 20,
                                        color: doc.activo ? '#22C55E' : '#94A3B8',
                                        background: doc.activo ? '#F0FDF4' : '#F1F5F9'
                                    }}>
                                        {doc.activo ? '● Activo' : '○ Inactivo'}
                                    </span>
                                </td>
                                <td style={{ padding: '12px 16px' }}>
                                    <span style={{
                                        fontSize: 11, fontWeight: 600, padding: '3px 8px', borderRadius: 20,
                                        color: doc.embedding ? '#2563EB' : '#F59E0B',
                                        background: doc.embedding ? '#DBEAFE' : '#FFFBEB'
                                    }}>
                                        {doc.embedding ? '✓ Listo' : '⟳ Procesando'}
                                    </span>
                                </td>
                                <td style={{ padding: '12px 16px' }}>
                                    <div style={{ display: 'flex', gap: 8 }}>
                                        <button
                                            onClick={() => handleToggle(doc.id)}
                                            disabled={toggling === doc.id}
                                            style={{
                                                padding: '5px 10px', fontSize: 12, fontWeight: 600,
                                                border: '1.5px solid #E2E8F0', borderRadius: 6,
                                                background: '#fff', color: '#64748B',
                                                cursor: toggling === doc.id ? 'not-allowed' : 'pointer',
                                                opacity: toggling === doc.id ? 0.6 : 1
                                            }}>
                                            {toggling === doc.id ? '...' : doc.activo ? 'Desactivar' : 'Activar'}
                                        </button>
                                        <button
                                            onClick={() => handleEliminar(doc.id, doc.nombre)}
                                            disabled={eliminando === doc.id}
                                            style={{
                                                padding: '5px 10px', fontSize: 12, fontWeight: 600,
                                                border: '1.5px solid #FECACA', borderRadius: 6,
                                                background: '#FEF2F2', color: '#EF4444',
                                                cursor: eliminando === doc.id ? 'not-allowed' : 'pointer',
                                                opacity: eliminando === doc.id ? 0.6 : 1
                                            }}>
                                            {eliminando === doc.id ? '...' : 'Eliminar'}
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default TablaDocumentos;
