import TablaAlertasGlobal from '../../components/super/TablaAlertasGlobal';

function CasosSuper() {
    return (
        <div style={{ padding: 32 }}>
            <div style={{ marginBottom: 28 }}>
                <h1 style={{ fontSize: 22, fontWeight: 800, color: '#1E293B', margin: '0 0 4px' }}>
                    Casos Escalados — Global
                </h1>
                <p style={{ fontSize: 13, color: '#94A3B8', margin: 0 }}>
                    Gestión centralizada de todos los casos de todas las empresas.
                </p>
            </div>

            <TablaAlertasGlobal />
        </div>
    );
}

export default CasosSuper;
