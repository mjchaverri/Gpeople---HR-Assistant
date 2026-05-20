import AyudaUrgente from '../../components/colaborador/AyudaUrgente';

function Ayuda() {
    return (
        <div>
            <div style={{ marginBottom: 28 }}>
                <h1 style={{ fontSize: 24, fontWeight: 800, color: '#1E293B', margin: '0 0 4px' }}>
                    Ayuda
                </h1>
                <p style={{ color: '#64748B', fontSize: 14, margin: 0 }}>
                    Recursos y contacto directo con el equipo de bienestar
                </p>
            </div>

            <AyudaUrgente />
        </div>
    );
}

export default Ayuda;
