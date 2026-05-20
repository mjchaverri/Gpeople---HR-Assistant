import { useState } from 'react';
import TablaEmpresas from '../../components/super/TablaEmpresas';
import ModalEmpresaForm from '../../components/super/ModalEmpresaForm';

function EmpresasSuper() {
    const [modal, setModal] = useState(null); // null | 'crear' | empresa objeto
    const [recarga, setRecarga] = useState(0);

    const handleGuardado = () => {
        setModal(null);
        setRecarga(r => r + 1);
    };

    return (
        <div style={{ padding: 32 }}>
            <div style={{ marginBottom: 28 }}>
                <h1 style={{ fontSize: 22, fontWeight: 800, color: '#1E293B', margin: '0 0 4px' }}>
                    Gestión de Empresas
                </h1>
                <p style={{ fontSize: 13, color: '#94A3B8', margin: 0 }}>
                    Administrá todas las empresas registradas en la plataforma.
                </p>
            </div>

            <TablaEmpresas
                onCrear={() => setModal('crear')}
                onEditar={(emp) => setModal(emp)}
                recarga={recarga}
            />

            {modal && (
                <ModalEmpresaForm
                    empresa={modal === 'crear' ? null : modal}
                    onCerrar={() => setModal(null)}
                    onGuardado={handleGuardado}
                />
            )}
        </div>
    );
}

export default EmpresasSuper;
