import ChatWindow from '../../components/chatbot/ChatWindow';

function Chatbot() {
    return (
        <div style={{ padding: 32, height: 'calc(100vh - 64px)', display: 'flex', flexDirection: 'column' }}>
            <div style={{ marginBottom: 20 }}>
                <h1 style={{ fontSize: 22, fontWeight: 800, color: '#1E293B', margin: '0 0 4px' }}>
                    Asistente HR
                </h1>
                <p style={{ fontSize: 13, color: '#94A3B8', margin: 0 }}>
                    Consultá sobre políticas, beneficios y procedimientos de tu empresa.
                </p>
            </div>
            <div style={{ flex: 1, minHeight: 0 }}>
                <ChatWindow />
            </div>
        </div>
    );
}

export default Chatbot;
