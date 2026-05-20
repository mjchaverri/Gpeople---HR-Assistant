const MENSAJES = {
    muy_bien:    { emoji: '🌟', titulo: '¡Qué bueno escucharlo!',       texto: 'Nos alegra que hayas tenido un gran día. Sigue así.' },
    bien:        { emoji: '😊', titulo: '¡Gracias por compartirlo!',    texto: 'Es valioso saber que estás bien. Seguimos cuidándote.' },
    neutral:     { emoji: '☁️', titulo: 'Registrado con éxito',         texto: 'Los días neutrales también son válidos. Mañana puede ser diferente.' },
    estresado:   { emoji: '💙', titulo: 'Gracias por tu honestidad',    texto: 'Sabemos que no es fácil. El equipo de RRHH tiene esto en cuenta.' },
    desmotivado: { emoji: '💜', titulo: 'Tu bienestar nos importa',     texto: 'Gracias por compartir cómo te sentís. Estamos aquí para apoyarte.' },
};

function CheckinExito({ estadoEmocional, onVolver }) {
    const msg = MENSAJES[estadoEmocional] || MENSAJES.neutral;

    return (
        <div style={{ textAlign: 'center', padding: '32px 0' }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>{msg.emoji}</div>
            <h2 style={{ fontSize: 24, fontWeight: 800, color: '#1E293B', margin: '0 0 8px' }}>
                {msg.titulo}
            </h2>
            <p style={{ color: '#64748B', fontSize: 15, margin: '0 0 32px', lineHeight: 1.6 }}>
                {msg.texto}
            </p>

            <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 8, padding: '10px 20px',
                background: '#F0FDF4', borderRadius: 20, marginBottom: 32
            }}>
                <span style={{ fontSize: 14 }}>✅</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#16A34A' }}>
                    Check-in registrado hoy
                </span>
            </div>

            <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
                <button onClick={onVolver} style={{
                    padding: '12px 24px', background: '#1E293B', color: '#fff',
                    border: 'none', borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: 'pointer'
                }}>
                    Ver mi historial
                </button>
            </div>
        </div>
    );
}

export default CheckinExito;
