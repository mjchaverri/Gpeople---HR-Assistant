const RECURSOS = [
    {
        icono: '📞', titulo: 'Línea de bienestar',
        descripcion: 'Disponible lunes a viernes de 8am a 6pm. Atención confidencial.',
        accion: 'Llamar ahora', tipo: 'primario'
    },
    {
        icono: '✉️', titulo: 'Contactar a RRHH',
        descripcion: 'Enviá un mensaje directo al equipo de Recursos Humanos.',
        accion: 'Enviar mensaje', tipo: 'secundario'
    },
    {
        icono: '📅', titulo: 'Agendar conversación',
        descripcion: 'Reservá un espacio privado con un especialista de bienestar.',
        accion: 'Ver disponibilidad', tipo: 'secundario'
    },
];

function AyudaUrgente() {
    return (
        <div>
            {/* Banner principal */}
            <div style={{
                background: 'linear-gradient(135deg, #1E293B 0%, #334155 100%)',
                borderRadius: 16, padding: '32px 36px', marginBottom: 32, color: '#fff'
            }}>
                <p style={{ margin: '0 0 8px', fontSize: 12, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 1 }}>
                    💙 ESTAMOS AQUÍ PARA VOS
                </p>
                <h2 style={{ fontSize: 24, fontWeight: 800, margin: '0 0 8px' }}>
                    Ayuda Urgente
                </h2>
                <p style={{ color: '#94A3B8', fontSize: 14, margin: 0, lineHeight: 1.6, maxWidth: 480 }}>
                    Si estás pasando por un momento difícil, no tenés que enfrentarlo solo.
                    Contás con apoyo confidencial y sin juicios.
                </p>
            </div>

            {/* Tarjetas de recursos */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginBottom: 32 }}>
                {RECURSOS.map((r, i) => (
                    <div key={i} style={{
                        background: '#fff', borderRadius: 12, padding: 24,
                        border: i === 0 ? '2px solid #1E293B' : '1px solid #E2E8F0',
                        display: 'flex', flexDirection: 'column', gap: 12
                    }}>
                        <span style={{ fontSize: 32 }}>{r.icono}</span>
                        <div>
                            <h4 style={{ margin: '0 0 4px', fontSize: 15, fontWeight: 700, color: '#1E293B' }}>
                                {r.titulo}
                            </h4>
                            <p style={{ margin: 0, fontSize: 13, color: '#64748B', lineHeight: 1.5 }}>
                                {r.descripcion}
                            </p>
                        </div>
                        <button style={{
                            marginTop: 'auto', padding: '10px 16px',
                            background: r.tipo === 'primario' ? '#1E293B' : '#F8FAFC',
                            color: r.tipo === 'primario' ? '#fff' : '#1E293B',
                            border: r.tipo === 'primario' ? 'none' : '1.5px solid #E2E8F0',
                            borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer'
                        }}>
                            {r.accion}
                        </button>
                    </div>
                ))}
            </div>

            {/* Nota de confidencialidad */}
            <div style={{
                background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: 10,
                padding: '14px 18px', display: 'flex', alignItems: 'flex-start', gap: 10
            }}>
                <span style={{ fontSize: 16, marginTop: 1 }}>🔒</span>
                <div>
                    <p style={{ margin: '0 0 2px', fontSize: 13, fontWeight: 600, color: '#16A34A' }}>
                        Todo es confidencial
                    </p>
                    <p style={{ margin: 0, fontSize: 12, color: '#166534' }}>
                        Ninguna conversación o solicitud de ayuda se comparte con tu jefatura ni con otros colaboradores.
                        Solo el equipo de RRHH tiene acceso.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default AyudaUrgente;
