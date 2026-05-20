function LoginPanelIzquierdo() {
    return (
        <div style={{
            width: '45%', background: '#1E293B', display: 'flex', flexDirection: 'column',
            justifyContent: 'space-between', padding: '40px 48px', position: 'relative', overflow: 'hidden'
        }}>
            <span style={{ fontSize: 18, fontWeight: 700, color: '#F8FAFC' }}>Gpeople</span>

            <div>
                <h1 style={{ fontSize: 40, fontWeight: 800, color: '#F8FAFC', lineHeight: 1.2, margin: '0 0 16px' }}>
                    Tu bienestar,<br />nuestra prioridad.
                </h1>
                <p style={{ color: '#94A3B8', fontSize: 15, lineHeight: 1.6, margin: 0 }}>
                    Descubre un espacio diseñado para potenciar tu desarrollo profesional mientras cuidamos de tu salud emocional.
                </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ display: 'flex' }}>
                    {['#E9D5FF', '#FFD8B1', '#94A3B8'].map((c, i) => (
                        <div key={i} style={{
                            width: 28, height: 28, borderRadius: '50%', background: c,
                            border: '2px solid #1E293B', marginLeft: i ? -8 : 0
                        }} />
                    ))}
                </div>
                <span style={{ color: '#64748B', fontSize: 13 }}>+2k colaboradores activos</span>
            </div>
        </div>
    );
}

export default LoginPanelIzquierdo;
