import { useState } from 'react';

function BurbujaMensaje({ mensaje }) {
    const { rol, texto, fuentes, escalado, cargando } = mensaje;
    const esUsuario = rol === 'usuario';
    const [fuentesAbiertas, setFuentesAbiertas] = useState(false);

    return (
        <div style={{
            display: 'flex', flexDirection: 'column',
            alignItems: esUsuario ? 'flex-end' : 'flex-start',
            gap: 6, maxWidth: '75%',
            alignSelf: esUsuario ? 'flex-end' : 'flex-start'
        }}>
            {/* Burbuja */}
            <div style={{
                padding: '12px 16px', borderRadius: esUsuario ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                background: esUsuario ? '#1E293B' : '#F8FAFC',
                border: esUsuario ? 'none' : '1px solid #E2E8F0',
                maxWidth: '100%'
            }}>
                {cargando ? (
                    <div style={{ display: 'flex', gap: 4, alignItems: 'center', padding: '2px 4px' }}>
                        {[0, 1, 2].map(i => (
                            <div key={i} style={{
                                width: 8, height: 8, borderRadius: '50%', background: '#94A3B8',
                                animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite`
                            }} />
                        ))}
                    </div>
                ) : (
                    <p style={{
                        margin: 0, fontSize: 14, lineHeight: 1.65,
                        color: esUsuario ? '#fff' : '#1E293B',
                        whiteSpace: 'pre-wrap', wordBreak: 'break-word'
                    }}>
                        {texto}
                    </p>
                )}
            </div>

            {/* Badge de escalación */}
            {escalado && (
                <div style={{
                    display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px',
                    background: '#FEF2F2', borderRadius: 8, border: '1px solid #FECACA'
                }}>
                    <span style={{ fontSize: 12 }}>🔴</span>
                    <span style={{ fontSize: 12, fontWeight: 600, color: '#EF4444' }}>
                        Tu caso fue escalado al equipo de RRHH
                    </span>
                </div>
            )}

            {/* Fuentes citadas */}
            {fuentes && fuentes.length > 0 && (
                <div style={{ width: '100%' }}>
                    <button
                        onClick={() => setFuentesAbiertas(f => !f)}
                        style={{
                            display: 'flex', alignItems: 'center', gap: 6,
                            background: 'none', border: 'none', cursor: 'pointer',
                            fontSize: 12, color: '#64748B', fontWeight: 600, padding: '2px 0'
                        }}>
                        <span style={{ fontSize: 11 }}>{fuentesAbiertas ? '▾' : '▸'}</span>
                        {fuentes.length} fuente{fuentes.length !== 1 ? 's' : ''} citada{fuentes.length !== 1 ? 's' : ''}
                    </button>

                    {fuentesAbiertas && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 6 }}>
                            {fuentes.map((f, i) => (
                                <div key={i} style={{
                                    background: '#F8FAFC', border: '1px solid #E2E8F0',
                                    borderRadius: 10, padding: '10px 14px'
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                                        <span style={{ fontSize: 14 }}>📄</span>
                                        <span style={{ fontSize: 12, fontWeight: 700, color: '#1E293B' }}>{f.nombre}</span>
                                    </div>
                                    {f.fragmento && (
                                        <p style={{
                                            margin: 0, fontSize: 12, color: '#64748B', lineHeight: 1.5,
                                            borderLeft: '3px solid #E2E8F0', paddingLeft: 10,
                                            fontStyle: 'italic'
                                        }}>
                                            "{f.fragmento.substring(0, 160)}{f.fragmento.length > 160 ? '...' : ''}"
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default BurbujaMensaje;
