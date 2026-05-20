import { useState, useRef } from 'react';
import { subirDocumento } from '../../../services/documentoChatbotService';
import { getUsuarioLocal } from '../../../services/authService';

function SubidorPDF({ onSubido }) {
    const [archivo, setArchivo] = useState(null);
    const [nombre, setNombre] = useState('');
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState('');
    const [exito, setExito] = useState('');
    const [arrastrando, setArrastrando] = useState(false);
    const inputRef = useRef(null);
    const usuario = getUsuarioLocal();

    const procesarArchivo = (file) => {
        if (!file) return;
        if (file.type !== 'application/pdf') { setError('Solo se permiten archivos PDF'); return; }
        if (file.size > 10 * 1024 * 1024) { setError('El archivo no puede superar los 10 MB'); return; }
        setArchivo(file);
        setNombre(file.name.replace('.pdf', ''));
        setError('');
        setExito('');
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setArrastrando(false);
        const file = e.dataTransfer.files[0];
        procesarArchivo(file);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!archivo) { setError('Seleccioná un archivo PDF'); return; }
        if (!nombre.trim()) { setError('El nombre del documento es requerido'); return; }

        setCargando(true);
        setError('');
        try {
            await subirDocumento(archivo, nombre.trim(), usuario?.empresa_id);
            setExito(`"${nombre.trim()}" subido correctamente. Los embeddings se están generando.`);
            setArchivo(null);
            setNombre('');
            if (inputRef.current) inputRef.current.value = '';
            if (onSubido) onSubido();
        } catch (e) {
            setError(e.message || 'Error al subir el documento');
        } finally {
            setCargando(false);
        }
    };

    return (
        <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #E2E8F0', padding: 24 }}>
            <div style={{ marginBottom: 20 }}>
                <h3 style={{ margin: '0 0 4px', fontSize: 15, fontWeight: 700, color: '#1E293B' }}>
                    Subir Documento PDF
                </h3>
                <p style={{ margin: 0, fontSize: 12, color: '#94A3B8' }}>
                    Los documentos se procesan con IA para habilitar búsqueda semántica en el chatbot.
                </p>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {/* Drop zone */}
                <div
                    onDragOver={e => { e.preventDefault(); setArrastrando(true); }}
                    onDragLeave={() => setArrastrando(false)}
                    onDrop={handleDrop}
                    onClick={() => inputRef.current?.click()}
                    style={{
                        border: `2px dashed ${arrastrando ? '#1E293B' : archivo ? '#22C55E' : '#E2E8F0'}`,
                        borderRadius: 10, padding: '28px 20px', textAlign: 'center',
                        cursor: 'pointer', transition: 'all 0.2s',
                        background: arrastrando ? '#F8FAFC' : archivo ? '#F0FDF4' : '#FAFAFA'
                    }}>
                    <input
                        ref={inputRef}
                        type="file"
                        accept=".pdf"
                        style={{ display: 'none' }}
                        onChange={e => procesarArchivo(e.target.files[0])}
                    />
                    <div style={{ fontSize: 28, marginBottom: 8 }}>{archivo ? '✅' : '📄'}</div>
                    {archivo ? (
                        <div>
                            <p style={{ margin: '0 0 4px', fontSize: 13, fontWeight: 600, color: '#16A34A' }}>{archivo.name}</p>
                            <p style={{ margin: 0, fontSize: 11, color: '#94A3B8' }}>{(archivo.size / 1024 / 1024).toFixed(2)} MB — Click para cambiar</p>
                        </div>
                    ) : (
                        <div>
                            <p style={{ margin: '0 0 4px', fontSize: 13, fontWeight: 600, color: '#1E293B' }}>Arrastrá tu PDF aquí</p>
                            <p style={{ margin: 0, fontSize: 12, color: '#94A3B8' }}>o hacé click para buscar · Máx. 10 MB</p>
                        </div>
                    )}
                </div>

                {/* Nombre */}
                <div>
                    <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 6 }}>
                        Nombre del documento
                    </label>
                    <input
                        type="text"
                        value={nombre}
                        onChange={e => setNombre(e.target.value)}
                        placeholder="Ej: Manual de Onboarding 2025"
                        style={{
                            width: '100%', padding: '10px 14px', border: '1.5px solid #E2E8F0',
                            borderRadius: 8, fontSize: 13, outline: 'none', color: '#1E293B', boxSizing: 'border-box'
                        }}
                    />
                </div>

                {error && (
                    <p style={{ margin: 0, fontSize: 13, color: '#EF4444', background: '#FEF2F2', padding: '10px 14px', borderRadius: 8 }}>
                        {error}
                    </p>
                )}

                {exito && (
                    <p style={{ margin: 0, fontSize: 13, color: '#16A34A', background: '#F0FDF4', padding: '10px 14px', borderRadius: 8 }}>
                        ✓ {exito}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={cargando || !archivo}
                    style={{
                        padding: '11px', background: '#1E293B', color: '#fff', border: 'none',
                        borderRadius: 8, fontSize: 13, fontWeight: 700,
                        cursor: cargando || !archivo ? 'not-allowed' : 'pointer',
                        opacity: cargando || !archivo ? 0.6 : 1
                    }}>
                    {cargando ? 'Procesando...' : 'Subir y Procesar'}
                </button>
            </form>
        </div>
    );
}

export default SubidorPDF;
