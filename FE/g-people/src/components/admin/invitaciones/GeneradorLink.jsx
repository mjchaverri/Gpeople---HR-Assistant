import { useState } from 'react';
import { generarLink } from '../../../services/invitacionService';
import { getUsuarioLocal } from '../../../services/authService';

function GeneradorLink({ onGenerado }) {
    const [link, setLink] = useState('');
    const [copiado, setCopiado] = useState(false);
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState('');
    const usuario = getUsuarioLocal();

    const handleGenerar = async () => {
        setCargando(true);
        setError('');
        try {
            const data = await generarLink(usuario?.empresa_id);
            const url = `${window.location.origin}/registro?token=${data.token}`;
            setLink(url);
            if (onGenerado) onGenerado();
        } catch (e) {
            setError(e.message || 'Error al generar el enlace');
        } finally {
            setCargando(false);
        }
    };

    const handleCopiar = async () => {
        try {
            await navigator.clipboard.writeText(link);
            setCopiado(true);
            setTimeout(() => setCopiado(false), 2000);
        } catch {
            setError('No se pudo copiar al portapapeles');
        }
    };

    return (
        <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #E2E8F0', padding: 24 }}>
            <div style={{ marginBottom: 16 }}>
                <h3 style={{ margin: '0 0 4px', fontSize: 15, fontWeight: 700, color: '#1E293B' }}>
                    Enlace de Registro General
                </h3>
                <p style={{ margin: 0, fontSize: 12, color: '#94A3B8' }}>
                    Genera un enlace único para compartir con múltiples colaboradores.
                </p>
            </div>

            {link ? (
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <div style={{ flex: 1, background: '#F8FAFC', borderRadius: 8, padding: '10px 14px', border: '1.5px solid #E2E8F0', overflow: 'hidden' }}>
                        <p style={{ margin: 0, fontSize: 12, color: '#64748B', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{link}</p>
                    </div>
                    <button
                        onClick={handleCopiar}
                        style={{
                            padding: '10px 18px', background: copiado ? '#F0FDF4' : '#1E293B',
                            color: copiado ? '#16A34A' : '#fff', border: copiado ? '1.5px solid #BBF7D0' : 'none',
                            borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.2s'
                        }}>
                        {copiado ? '✓ Copiado' : 'Copiar'}
                    </button>
                    <button
                        onClick={handleGenerar}
                        disabled={cargando}
                        style={{ padding: '10px 14px', background: '#F8FAFC', color: '#64748B', border: '1.5px solid #E2E8F0', borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
                        Nuevo
                    </button>
                </div>
            ) : (
                <button
                    onClick={handleGenerar}
                    disabled={cargando}
                    style={{
                        padding: '11px 24px', background: '#1E293B', color: '#fff',
                        border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 600,
                        cursor: cargando ? 'not-allowed' : 'pointer', opacity: cargando ? 0.7 : 1
                    }}>
                    {cargando ? 'Generando...' : 'Generar Enlace de Registro'}
                </button>
            )}

            {error && (
                <p style={{ margin: '10px 0 0', fontSize: 13, color: '#EF4444' }}>{error}</p>
            )}
        </div>
    );
}

export default GeneradorLink;
