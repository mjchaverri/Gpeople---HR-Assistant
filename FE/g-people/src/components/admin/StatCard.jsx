function StatCard({ titulo, valor, subtitulo, color = '#1E293B', badge, onAccion, labelAccion }) {
    return (
        <div style={{
            background: '#fff', borderRadius: 12, padding: '20px 24px',
            border: '1px solid #E2E8F0', flex: 1
        }}>
            <p style={{ margin: '0 0 8px', fontSize: 12, color: '#94A3B8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                {titulo}
            </p>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10 }}>
                <span style={{ fontSize: 32, fontWeight: 800, color: '#1E293B', lineHeight: 1 }}>
                    {valor}
                </span>
                {badge && (
                    <span style={{
                        fontSize: 12, fontWeight: 700, color,
                        background: `${color}15`, padding: '2px 8px', borderRadius: 20, marginBottom: 4
                    }}>
                        {badge}
                    </span>
                )}
            </div>
            {subtitulo && (
                <p style={{ margin: '6px 0 0', fontSize: 12, color: '#94A3B8' }}>{subtitulo}</p>
            )}
            {labelAccion && (
                <button onClick={onAccion} style={{
                    marginTop: 8, background: 'none', border: 'none', padding: 0,
                    fontSize: 12, fontWeight: 600, color: '#F59E0B', cursor: 'pointer'
                }}>
                    {labelAccion}
                </button>
            )}
        </div>
    );
}

export default StatCard;
