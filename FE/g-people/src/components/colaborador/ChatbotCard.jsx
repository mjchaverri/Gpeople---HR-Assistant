import { useNavigate } from 'react-router-dom';

function ChatbotCard() {
    const navigate = useNavigate();

    return (
        <div style={{
            background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #E2E8F0',
            display: 'flex', flexDirection: 'column', gap: 12
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{
                    width: 44, height: 44, borderRadius: 12, background: '#E9D5FF',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20
                }}>🤖</div>
                <span style={{
                    fontSize: 11, fontWeight: 600, color: '#22C55E', background: '#F0FDF4',
                    padding: '2px 8px', borderRadius: 20
                }}>ONLINE</span>
            </div>

            <div>
                <h3 style={{ margin: '0 0 4px', fontSize: 16, fontWeight: 700, color: '#1E293B' }}>
                    Asistente HR
                </h3>
                <p style={{ margin: 0, fontSize: 13, color: '#64748B', lineHeight: 1.5 }}>
                    ¿Dudas sobre beneficios, vacaciones o nómina? Pregúntame.
                </p>
            </div>

            <button onClick={() => navigate('/chatbot')} style={{
                width: '100%', padding: '10px', background: '#F8FAFC', color: '#1E293B',
                border: '1.5px solid #E2E8F0', borderRadius: 8, fontWeight: 600,
                fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center',
                justifyContent: 'center', gap: 6
            }}>
                💬 Chat de ayuda
            </button>
        </div>
    );
}

export default ChatbotCard;
