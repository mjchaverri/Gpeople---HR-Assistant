const FACTORES = [
    { valor: 'carga_trabajo',    label: 'Carga de trabajo',       emoji: '📋' },
    { valor: 'relacion_equipo',  label: 'Relación con el equipo', emoji: '👥' },
    { valor: 'liderazgo',        label: 'Liderazgo',              emoji: '🧭' },
    { valor: 'factores_personales', label: 'Factores personales', emoji: '🏠' },
    { valor: 'ambiente_fisico',  label: 'Ambiente físico',        emoji: '🏢' },
    { valor: 'otro',             label: 'Otro',                   emoji: '💬' },
];

function Paso2Factores({ valores, onChange }) {
    const toggle = (valor) => {
        const nuevo = valores.includes(valor)
            ? valores.filter(v => v !== valor)
            : [...valores, valor];
        onChange(nuevo);
    };

    return (
        <div>
            <h2 style={{ fontSize: 22, fontWeight: 800, color: '#1E293B', margin: '0 0 8px' }}>
                ¿Qué influyó en tu estado hoy?
            </h2>
            <p style={{ color: '#64748B', fontSize: 14, margin: '0 0 28px' }}>
                Podés seleccionar más de uno.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {FACTORES.map((f) => {
                    const activo = valores.includes(f.valor);
                    return (
                        <button key={f.valor} onClick={() => toggle(f.valor)} style={{
                            display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
                            borderRadius: 12, border: `2px solid ${activo ? '#1E293B' : '#E2E8F0'}`,
                            background: activo ? '#F1F5F9' : '#fff', cursor: 'pointer', textAlign: 'left'
                        }}>
                            <span style={{ fontSize: 22 }}>{f.emoji}</span>
                            <span style={{
                                fontSize: 13, fontWeight: activo ? 700 : 500,
                                color: activo ? '#1E293B' : '#64748B', lineHeight: 1.3
                            }}>
                                {f.label}
                            </span>
                            {activo && <span style={{ marginLeft: 'auto', color: '#1E293B', fontSize: 14 }}>✓</span>}
                        </button>
                    );
                })}
            </div>

            {valores.length === 0 && (
                <p style={{ marginTop: 12, fontSize: 13, color: '#F59E0B' }}>
                    Seleccioná al menos un factor para continuar.
                </p>
            )}
        </div>
    );
}

export default Paso2Factores;
