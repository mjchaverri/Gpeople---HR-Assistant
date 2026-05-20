function RegistroPanelIzquierdo({ empresa }) {
    return (
        <div style={{
            width: '40%', background: '#1E293B', display: 'flex', flexDirection: 'column',
            justifyContent: 'center', padding: '48px', gap: 24
        }}>
            <span style={{ fontSize: 18, fontWeight: 700, color: '#F8FAFC' }}>Gpeople</span>

            {empresa && (
                <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: 12, padding: 24 }}>
                    <p style={{ margin: '0 0 4px', fontSize: 12, color: '#64748B', textTransform: 'uppercase', letterSpacing: 1 }}>
                        Te invita
                    </p>
                    <p style={{ margin: 0, fontSize: 20, fontWeight: 700, color: '#F8FAFC' }}>{empresa.nombre}</p>
                </div>
            )}

            <div>
                <h1 style={{ fontSize: 32, fontWeight: 800, color: '#F8FAFC', margin: '0 0 12px', lineHeight: 1.2 }}>
                    Únete a tu equipo
                </h1>
                <p style={{ color: '#94A3B8', fontSize: 14, lineHeight: 1.6, margin: 0 }}>
                    Crea tu cuenta para acceder a tu espacio de bienestar y el asistente de RRHH.
                </p>
            </div>
        </div>
    );
}

export default RegistroPanelIzquierdo;
