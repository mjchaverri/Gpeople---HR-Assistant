import { useState, useEffect } from 'react';
import { getSemaforoDepartamentos } from '../../services/registroEmocionalService';
import { getUsuarioLocal } from '../../services/authService';
import TarjetaSemaforo from './TarjetaSemaforo';

function SemaforoDepartamentos() {
    const [datos, setDatos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const usuario = getUsuarioLocal();

    useEffect(() => {
        getSemaforoDepartamentos(usuario?.empresa_id)
            .then(setDatos)
            .catch(() => setDatos([]))
            .finally(() => setCargando(false));
    }, []);

    if (cargando) {
        return (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
                {[1, 2, 3, 4].map(i => (
                    <div key={i} style={{ height: 140, background: '#F1F5F9', borderRadius: 12, animation: 'pulse 1.5s infinite' }} />
                ))}
            </div>
        );
    }

    if (datos.length === 0) {
        return (
            <div style={{ background: '#F8FAFC', borderRadius: 12, padding: 32, textAlign: 'center', border: '1.5px dashed #E2E8F0' }}>
                <p style={{ color: '#94A3B8', fontSize: 14, margin: 0 }}>No hay departamentos registrados aún.</p>
            </div>
        );
    }

    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
            {datos.map((item, i) => (
                <TarjetaSemaforo
                    key={i}
                    departamento={item.departamento}
                    semaforo={item.semaforo}
                    total={item.total}
                />
            ))}
        </div>
    );
}

export default SemaforoDepartamentos;
