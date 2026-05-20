import { useState } from 'react';
import SubidorPDF from '../../components/admin/documentos/SubidorPDF';
import TablaDocumentosGlobal from '../../components/super/TablaDocumentosGlobal';

function DocumentosSuper() {
    const [recarga, setRecarga] = useState(0);

    return (
        <div style={{ padding: 32 }}>
            <div style={{ marginBottom: 28 }}>
                <h1 style={{ fontSize: 22, fontWeight: 800, color: '#1E293B', margin: '0 0 4px' }}>
                    Knowledge Base Global
                </h1>
                <p style={{ fontSize: 13, color: '#94A3B8', margin: 0 }}>
                    Documentos compartidos disponibles para el chatbot de todas las empresas.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr', gap: 20, alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <SubidorPDF onSubido={() => setRecarga(r => r + 1)} />
                    <div style={{ background: '#F8FAFC', borderRadius: 10, padding: '14px 16px', border: '1px solid #E2E8F0' }}>
                        <p style={{ margin: '0 0 4px', fontSize: 12, fontWeight: 700, color: '#1E293B' }}>Base compartida</p>
                        <p style={{ margin: 0, fontSize: 12, color: '#64748B', lineHeight: 1.5 }}>
                            Los documentos subidos aquí son accesibles por el chatbot de todas las empresas. Usá esta sección para políticas generales, reglamentos laborales o manuales corporativos.
                        </p>
                    </div>
                </div>
                <TablaDocumentosGlobal recarga={recarga} />
            </div>
        </div>
    );
}

export default DocumentosSuper;
