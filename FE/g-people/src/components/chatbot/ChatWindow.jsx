import { useState, useEffect, useRef } from 'react';
import { enviarMensaje, getHistorial } from '../../services/chatbotService';
import BurbujaMensaje from './BurbujaMensaje';
import InputChat from './InputChat';

const MENSAJE_BIENVENIDA = {
    id: 'bienvenida',
    rol: 'asistente',
    texto: '¡Hola! Soy tu Asistente HR de Gpeople. Puedo ayudarte con consultas sobre políticas de la empresa, beneficios, procedimientos y más. ¿En qué te puedo ayudar hoy?',
    fuentes: [],
    escalado: false
};

function ChatWindow() {
    const [mensajes, setMensajes] = useState([MENSAJE_BIENVENIDA]);
    const [esperando, setEsperando] = useState(false);
    const [cargandoHistorial, setCargandoHistorial] = useState(true);
    const bottomRef = useRef(null);

    useEffect(() => {
        getHistorial()
            .then(historial => {
                if (historial && historial.length > 0) {
                    const convertidos = historial.flatMap(conv => [
                        {
                            id: `u-${conv.id}`,
                            rol: 'usuario',
                            texto: conv.pregunta,
                            fuentes: [],
                            escalado: false
                        },
                        {
                            id: `a-${conv.id}`,
                            rol: 'asistente',
                            texto: conv.respuesta,
                            fuentes: conv.documentos_fuente || [],
                            escalado: conv.escalado || false
                        }
                    ]);
                    setMensajes([MENSAJE_BIENVENIDA, ...convertidos]);
                }
            })
            .catch(() => {})
            .finally(() => setCargandoHistorial(false));
    }, []);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [mensajes]);

    const handleEnviar = async (texto) => {
        const idUsuario = `u-${Date.now()}`;
        const idAsistente = `a-${Date.now()}`;

        setMensajes(prev => [
            ...prev,
            { id: idUsuario, rol: 'usuario', texto, fuentes: [], escalado: false },
            { id: idAsistente, rol: 'asistente', texto: '', fuentes: [], escalado: false, cargando: true }
        ]);
        setEsperando(true);

        try {
            const data = await enviarMensaje(texto);
            setMensajes(prev => prev.map(m =>
                m.id === idAsistente
                    ? {
                        ...m,
                        texto: data.respuesta || 'Lo siento, no pude generar una respuesta.',
                        fuentes: data.documentos_fuente || [],
                        escalado: data.escalado || false,
                        cargando: false
                    }
                    : m
            ));
        } catch {
            setMensajes(prev => prev.map(m =>
                m.id === idAsistente
                    ? { ...m, texto: 'Ocurrió un error al procesar tu consulta. Por favor intentá de nuevo.', cargando: false }
                    : m
            ));
        } finally {
            setEsperando(false);
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#fff', borderRadius: 12, border: '1px solid #E2E8F0', overflow: 'hidden' }}>

            {/* Header */}
            <div style={{ padding: '16px 24px', borderBottom: '1px solid #F1F5F9', display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: '#1E293B', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>
                    🤖
                </div>
                <div>
                    <p style={{ margin: 0, fontSize: 15, fontWeight: 700, color: '#1E293B' }}>Asistente HR</p>
                    <p style={{ margin: 0, fontSize: 12, color: '#22C55E', fontWeight: 600 }}>● En línea</p>
                </div>
            </div>

            {/* Lista de mensajes */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
                {cargandoHistorial ? (
                    <p style={{ color: '#94A3B8', fontSize: 13, textAlign: 'center', margin: 'auto' }}>Cargando historial...</p>
                ) : (
                    mensajes.map(msg => (
                        <BurbujaMensaje key={msg.id} mensaje={msg} />
                    ))
                )}
                <div ref={bottomRef} />
            </div>

            {/* Sugerencias rápidas (solo si hay pocos mensajes) */}
            {mensajes.length <= 1 && !esperando && (
                <div style={{ padding: '0 24px 16px', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {[
                        '¿Cuáles son mis beneficios?',
                        '¿Cómo solicito vacaciones?',
                        '¿Cuál es la política de teletrabajo?',
                        '¿A quién contacto para RRHH?'
                    ].map(sugerencia => (
                        <button
                            key={sugerencia}
                            onClick={() => handleEnviar(sugerencia)}
                            style={{
                                padding: '7px 14px', background: '#F8FAFC', color: '#1E293B',
                                border: '1.5px solid #E2E8F0', borderRadius: 20, fontSize: 12,
                                fontWeight: 500, cursor: 'pointer', transition: 'all 0.15s'
                            }}
                            onMouseEnter={e => { e.target.style.background = '#F1F5F9'; e.target.style.borderColor = '#CBD5E1'; }}
                            onMouseLeave={e => { e.target.style.background = '#F8FAFC'; e.target.style.borderColor = '#E2E8F0'; }}>
                            {sugerencia}
                        </button>
                    ))}
                </div>
            )}

            {/* Input */}
            <InputChat onEnviar={handleEnviar} deshabilitado={esperando || cargandoHistorial} />
        </div>
    );
}

export default ChatWindow;
