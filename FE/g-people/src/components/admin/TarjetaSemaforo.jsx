const CONFIG_SEMAFORO = {
    saludable:   { color: '#22C55E', bg: '#F0FDF4', label: 'SALUDABLE' },
    observacion: { color: '#F59E0B', bg: '#FFFBEB', label: 'OBSERVACIÓN' },
    alerta:      { color: '#EF4444', bg: '#FEF2F2', label: 'ALERTA' },
    sin_datos:   { color: '#94A3B8', bg: '#F8FAFC', label: 'SIN DATOS' },
};

function TarjetaSemaforo({ departamento, semaforo, total }) {
    const cfg = CONFIG_SEMAFORO[semaforo] || CONFIG_SEMAFORO.sin_datos;
    const porcentaje = semaforo === 'saludable' ? 85 : semaforo === 'observacion' ? 55 : semaforo === 'alerta' ? 25 : 0;

    return (
        <div style={{
            background: '#fff', borderRadius: 12, padding: 20,
            border: `1px solid ${semaforo === 'alerta' ? '#FECACA' : '#E2E8F0'}`
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <p style={{ margin: 0, fontSize: 11, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                    {departamento?.nombre || 'Departamento'}
                </p>
                <span style={{
                    fontSize: 10, fontWeight: 700, color: cfg.color,
                    background: cfg.bg, padding: '3px 8px', borderRadius: 20
                }}>
                    {cfg.label}
                </span>
            </div>

            <p style={{ margin: '0 0 12px', fontSize: 26, fontWeight: 800, color: '#1E293B' }}>
                {porcentaje}%
                <span style={{ fontSize: 12, fontWeight: 500, color: '#94A3B8', marginLeft: 4 }}>bienestar</span>
            </p>

            {/* Barra de progreso */}
            <div style={{ height: 6, background: '#F1F5F9', borderRadius: 3, marginBottom: 8 }}>
                <div style={{
                    height: '100%', width: `${porcentaje}%`, background: cfg.color,
                    borderRadius: 3, transition: 'width 0.5s ease'
                }} />
            </div>

            <p style={{ margin: 0, fontSize: 11, color: '#94A3B8' }}>
                {total >= 5 ? `${total} registros esta semana` : 'Sin datos suficientes'}
            </p>
        </div>
    );
}

export default TarjetaSemaforo;
