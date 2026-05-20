import { useState } from 'react';
import TablaColaboradores from '../../components/admin/colaboradores/TablaColaboradores';
import ModalCrearColaborador from '../../components/admin/colaboradores/ModalCrearColaborador';

function ColaboradoresAdmin() {
    const [modalAbierto, setModalAbierto] = useState(false);
    const [recarga, setRecarga] = useState(0);

    const handleCreado = () => {
        setModalAbierto(false);
        setRecarga(r => r + 1);
    };

    return (
        <div style={{ padding: 32 }}>
            <div style={{ marginBottom: 28 }}>
                <h1 style={{ fontSize: 22, fontWeight: 800, color: '#1E293B', margin: '0 0 4px' }}>
                    Gestión de Colaboradores
                </h1>
                <p style={{ fontSize: 13, color: '#94A3B8', margin: 0 }}>
                    Administrá los usuarios de tu empresa y sus roles.
                </p>
            </div>

            <TablaColaboradores
                onCrear={() => setModalAbierto(true)}
                recarga={recarga}
            />

            {modalAbierto && (
                <ModalCrearColaborador
                    onCerrar={() => setModalAbierto(false)}
                    onCreado={handleCreado}
                />
            )}
        </div>
    );
}

export default ColaboradoresAdmin;
