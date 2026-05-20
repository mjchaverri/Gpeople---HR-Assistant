import { useState, useEffect } from 'react';
import { getDocumentos, toggleDocumento, eliminarDocumento } from '../../services/documentoChatbotService';

function TablaDocumentosGlobal({ recarga }) {
    const [documentos, setDocumentos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [toggling, setToggling] = useState(null);
    const [eliminando, setEliminando] = useState(null);

    const cargar = () => {
        setCargando(true);
        // Sin empresa_id → trae todos los documentos (base compartida)
        getDocumentos()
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
        if (!window.confirm(`¿Eliminar "${nombre}"? Esta acción no se puede deshacer.`)) return;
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

    return (
        <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #E2E8F0', overflow: 'hidden' }}>
            <div style={{ padding: '16px 24px', borderBottom: '1px solid #F1F5F9' }}>
                <h3 style={{ margin: '0 0 2px', fontSize: 15, fontWeight: 700, color: '#1E293B' }}>
                    Knowledge Base Global
                </h3>
                <p style={{ margin: 0, fontSize: 12, color: '#94A3B8' }}>
                    {documentos.length} documento{documentos.length !== 1 ? 's' : ''} · Disponibles para todas las empresas
                </p>
            </div>

            {cargando ? (
                <div style={{ padding: 32, textAlign: 'center' }}>
                    <p style={{ color: '#94A3B8', fontSize: 13 }}>Cargando documentos...</p>
                </div>
            ) : documentos.length === 0 ? (
                <div style={{ padding: 40, textAlign: 'center', border: '1.5px dashed #E2E8F0', margin: 16, borderRadius: 10 }}>
                    <p style={{ fontSize: 28, margin: '0 0 8px' }}>📚</p>
                    <p style={{ color: '#94A3B8', fontSize: 13, margin: 0 }}>No hay documentos en la base compartida.</p>
                    <p style={{ color: '#CBD5E1', fontSize: 12, margin: '4px 0 0' }}>Subí el primer documento para que todas las empresas puedan usarlo.</p>
                </div>
            ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ background: '#F8FAFC' }}>
                            {['Documento', 'Empresa', 'Fecha', 'Estado', 'Embeddings', 'Acciones'].map(h => (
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
                                        <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: '#1E293B' }}>{doc.nombre}</p>
                                    </div>
                                </td>
                                <td style={{ padding: '12px 16px' }}>
                                    {doc.es_base_compartida || !doc.empresa_id ? (
                                        <span style={{ fontSize: 11, fontWeight: 600, color: '#7C3AED', background: '#EDE9FE', padding: '3px 8px', borderRadius: 20 }}>
                                            Compartido
                                        </span>
                                    ) : (
                                        <span style={{ fontSize: 12, color: '#64748B' }}>
                                            {doc.Empresa?.nombre || `Empresa #${doc.empresa_id}`}
                                        </span>
                                    )}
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

export default TablaDocumentosGlobal;
