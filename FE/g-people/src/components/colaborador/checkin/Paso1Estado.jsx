const ESTADOS = [
    { valor: 'muy_bien',     emoji: '😄', label: 'Muy bien',     color: '#22C55E', bg: '#F0FDF4' },
    { valor: 'bien',         emoji: '🙂', label: 'Bien',         color: '#84CC16', bg: '#F7FEE7' },
    { valor: 'neutral',      emoji: '😐', label: 'Neutral',      color: '#F59E0B', bg: '#FFFBEB' },
    { valor: 'estresado',    emoji: '😟', label: 'Estresado/a',  color: '#F97316', bg: '#FFF7ED' },
    { valor: 'desmotivado',  emoji: '😞', label: 'Desmotivado/a',color: '#EF4444', bg: '#FEF2F2' },
];

function Paso1Estado({ valor, onChange }) {
    return (
        <div>
            <h2 style={{ fontSize: 22, fontWeight: 800, color: '#1E293B', margin: '0 0 8px' }}>
                ¿Cómo te sentiste hoy?
            </h2>
            <p style={{ color: '#64748B', fontSize: 14, margin: '0 0 28px' }}>
                Selecciona el estado que mejor describe tu día.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {ESTADOS.map((e) => (
                    <button key={e.valor} onClick={() => onChange(e.valor)} style={{
                        display: 'flex', alignItems: 'center', gap: 16, padding: '16px 20px',
                        borderRadius: 12, border: `2px solid ${valor === e.valor ? e.color : '#E2E8F0'}`,
                        background: valor === e.valor ? e.bg : '#fff',
                        cursor: 'pointer', textAlign: 'left', transition: 'all 0.15s'
                    }}>
                        <span style={{ fontSize: 28 }}>{e.emoji}</span>
                        <span style={{
                            fontSize: 15, fontWeight: valor === e.valor ? 700 : 500,
                            color: valor === e.valor ? e.color : '#374151'
                        }}>
                            {e.label}
                        </span>
                        {valor === e.valor && (
                            <span style={{ marginLeft: 'auto', color: e.color, fontSize: 18 }}>✓</span>
                        )}
                    </button>
                ))}
            </div>
        </div>
    );
}

export default Paso1Estado;
