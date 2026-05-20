import { getUsuarioLocal } from '../../services/authService';
import CheckinCard from '../../components/colaborador/CheckinCard';
import ChatbotCard from '../../components/colaborador/ChatbotCard';

function InicioColaborador() {
    const usuario = getUsuarioLocal();

    return (
        <div>
            <h1 style={{ fontSize: 28, fontWeight: 800, color: '#1E293B', margin: '0 0 4px' }}>
                ¡Hola, {usuario?.nombre?.split(' ')[0]}!
            </h1>
            <p style={{ color: '#64748B', fontSize: 15, margin: '0 0 32px' }}>
                ¿Cómo te sientes hoy?
            </p>

            <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
                <CheckinCard />
                <ChatbotCard />
            </div>
        </div>
    );
}

export default InicioColaborador;
