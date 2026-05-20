function Paso3Comentario({ valor, onChange }) {
    return (
        <div>
            <h2 style={{ fontSize: 22, fontWeight: 800, color: '#1E293B', margin: '0 0 8px' }}>
                ¿Querés agregar algo más?
            </h2>
            <p style={{ color: '#64748B', fontSize: 14, margin: '0 0 8px' }}>
                Este campo es opcional y anónimo. Tu comentario nos ayuda a entender mejor el clima del equipo.
            </p>
            <div style={{
                display: 'flex', alignItems: 'center', gap: 6, padding: '8px 12px',
                background: '#F0FDF4', borderRadius: 8, marginBottom: 20
            }}>
                <span style={{ fontSize: 14 }}>🔒</span>
                <span style={{ fontSize: 12, color: '#16A34A', fontWeight: 500 }}>
                    Tu identidad nunca se asocia con este comentario
                </span>
            </div>

            <textarea
                value={valor}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Ej: Tuve una reunión muy productiva hoy, pero siento que la carga aumentó esta semana..."
                rows={5}
                maxLength={500}
                style={{
                    width: '100%', padding: '14px', borderRadius: 12,
                    border: '1.5px solid #E2E8F0', fontSize: 14, resize: 'none',
                    outline: 'none', boxSizing: 'border-box', color: '#1E293B',
                    background: '#F8FAFC', lineHeight: 1.6, fontFamily: "'Plus Jakarta Sans', sans-serif"
                }}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 6 }}>
                <span style={{ fontSize: 12, color: '#94A3B8' }}>{valor.length}/500</span>
            </div>
        </div>
    );
}

export default Paso3Comentario;
