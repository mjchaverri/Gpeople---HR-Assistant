import { useNavigate } from 'react-router-dom';

function CheckinCard() {
    const navigate = useNavigate();

    return (
        <div style={{
            background: '#1E293B', borderRadius: 16, padding: 32, maxWidth: 580,
            display: 'flex', flexDirection: 'column', gap: 16
        }}>
            <p style={{ margin: 0, fontSize: 12, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 1 }}>
                ♡ TU BIENESTAR IMPORTA
            </p>
            <div>
                <h2 style={{ fontSize: 24, fontWeight: 800, color: '#fff', margin: '0 0 8px' }}>
                    Es momento de tu Check-in Diario
                </h2>
                <p style={{ color: '#94A3B8', fontSize: 14, margin: 0, lineHeight: 1.6 }}>
                    Tómate 2 minutos para conectar contigo mismo y ayudarnos a mejorar tu experiencia.
                </p>
            </div>
            <button onClick={() => navigate('/mi-bienestar')} style={{
                alignSelf: 'flex-start', padding: '10px 20px', background: '#fff', color: '#1E293B',
                border: 'none', borderRadius: 8, fontWeight: 600, fontSize: 14, cursor: 'pointer'
            }}>
                Comenzar ahora →
            </button>
        </div>
    );
}

export default CheckinCard;
