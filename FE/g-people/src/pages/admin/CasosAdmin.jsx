import { useState } from 'react';
import TablaCasosAdmin from '../../components/admin/casos/TablaCasosAdmin';
import ModalDetalleCaso from '../../components/admin/casos/ModalDetalleCaso';

function CasosAdmin() {
    const [casoSeleccionado, setCasoSeleccionado] = useState(null);
    const [recarga, setRecarga] = useState(0);

    const handleActualizado = () => {
        setCasoSeleccionado(null);
        setRecarga(r => r + 1);
    };

    return (
        <div style={{ padding: 32 }}>
            <div style={{ marginBottom: 28 }}>
                <h1 style={{ fontSize: 22, fontWeight: 800, color: '#1E293B', margin: '0 0 4px' }}>
                    Gestor de Casos Escalados
                </h1>
                <p style={{ fontSize: 13, color: '#94A3B8', margin: 0 }}>
                    Seguimiento y atención de alertas de bienestar de tu equipo.
                </p>
            </div>

            <TablaCasosAdmin
                onVerDetalle={setCasoSeleccionado}
                recarga={recarga}
            />

            {casoSeleccionado && (
                <ModalDetalleCaso
                    caso={casoSeleccionado}
                    onCerrar={() => setCasoSeleccionado(null)}
                    onActualizado={handleActualizado}
                />
            )}
        </div>
    );
}

export default CasosAdmin;
