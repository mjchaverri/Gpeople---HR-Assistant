function RecomendacionCard({ categoria, tiempo, titulo, descripcion }) {
    const COLORES = {
        MINDFULNESS: { bg: '#EDE9FE', color: '#7C3AED' },
        ERGONOMÍA:   { bg: '#FEF3C7', color: '#D97706' },
        BIENESTAR:   { bg: '#DCFCE7', color: '#16A34A' },
        PRODUCTIVIDAD: { bg: '#DBEAFE', color: '#2563EB' },
    };

    const estilo = COLORES[categoria] || { bg: '#F1F5F9', color: '#475569' };

    return (
        <div style={{
            background: '#fff', borderRadius: 12, overflow: 'hidden',
            border: '1px solid #E2E8F0', cursor: 'pointer'
        }}>
            <div style={{ height: 4, background: estilo.color }} />
            <div style={{ padding: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                    <span style={{
                        fontSize: 11, fontWeight: 700, color: estilo.color,
                        background: estilo.bg, padding: '3px 8px', borderRadius: 20
                    }}>
                        {categoria}
                    </span>
                    <span style={{ fontSize: 11, color: '#94A3B8' }}>• {tiempo}</span>
                </div>
                <h4 style={{ margin: '0 0 6px', fontSize: 14, fontWeight: 700, color: '#1E293B' }}>{titulo}</h4>
                <p style={{ margin: 0, fontSize: 12, color: '#64748B', lineHeight: 1.5 }}>{descripcion}</p>
            </div>
        </div>
    );
}

export default RecomendacionCard;
