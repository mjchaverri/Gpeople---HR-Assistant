import { useState, useEffect } from 'react';
import { getEmpresas } from '../../services/empresaService';
import TarjetaEmpresa from './TarjetaEmpresa';

function ListaEmpresas({ onVerDetalle }) {
    const [empresas, setEmpresas] = useState([]);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        getEmpresas()
            .then(setEmpresas)
            .catch(() => setEmpresas([]))
            .finally(() => setCargando(false));
    }, []);

    if (cargando) {
        return (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
                {[1, 2, 3].map(i => (
                    <div key={i} style={{ height: 200, background: '#F1F5F9', borderRadius: 14 }} />
                ))}
            </div>
        );
    }

    if (empresas.length === 0) {
        return (
            <div style={{ background: '#F8FAFC', borderRadius: 12, padding: 40, textAlign: 'center', border: '1.5px dashed #E2E8F0' }}>
                <p style={{ color: '#94A3B8', fontSize: 14, margin: 0 }}>No hay empresas registradas aún.</p>
            </div>
        );
    }

    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            {empresas.map(empresa => (
                <TarjetaEmpresa
                    key={empresa.id}
                    empresa={empresa}
                    onVerDetalle={onVerDetalle}
                />
            ))}
        </div>
    );
}

export default ListaEmpresas;
