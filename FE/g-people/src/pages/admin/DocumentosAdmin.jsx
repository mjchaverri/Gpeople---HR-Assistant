import { useState } from 'react';
import SubidorPDF from '../../components/admin/documentos/SubidorPDF';
import TablaDocumentos from '../../components/admin/documentos/TablaDocumentos';

function DocumentosAdmin() {
    const [recarga, setRecarga] = useState(0);

    return (
        <div style={{ padding: 32 }}>
            <div style={{ marginBottom: 28 }}>
                <h1 style={{ fontSize: 22, fontWeight: 800, color: '#1E293B', margin: '0 0 4px' }}>
                    Documentos del Chatbot
                </h1>
                <p style={{ fontSize: 13, color: '#94A3B8', margin: 0 }}>
                    Cargá los PDFs que usará el asistente HR para responder preguntas de tu equipo.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr', gap: 20, alignItems: 'flex-start' }}>
                <SubidorPDF onSubido={() => setRecarga(r => r + 1)} />
                <TablaDocumentos recarga={recarga} />
            </div>
        </div>
    );
}

export default DocumentosAdmin;
