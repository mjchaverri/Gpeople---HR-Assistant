import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { validarInvitacion } from '../services/authService';
import RegistroPanelIzquierdo from '../components/auth/RegistroPanelIzquierdo';
import RegistroForm from '../components/auth/RegistroForm';

function Registro() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const token = searchParams.get('token');

    const [invitacion, setInvitacion] = useState(null);
    const [errorInvitacion, setErrorInvitacion] = useState('');
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        if (!token) {
            setErrorInvitacion('No se encontró un token de invitación en el enlace.');
            setCargando(false);
            return;
        }
        validarInvitacion(token)
            .then(setInvitacion)
            .catch((err) => setErrorInvitacion(err.message))
            .finally(() => setCargando(false));
    }, [token]);

    if (cargando) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                <p style={{ color: '#64748B' }}>Validando invitación...</p>
            </div>
        );
    }

    if (errorInvitacion) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                <div style={{ textAlign: 'center', maxWidth: 400 }}>
                    <div style={{ fontSize: 48, marginBottom: 16 }}>⚠️</div>
                    <h2 style={{ color: '#1E293B', marginBottom: 8 }}>Invitación inválida</h2>
                    <p style={{ color: '#64748B', marginBottom: 24 }}>{errorInvitacion}</p>
                    <button onClick={() => navigate('/login')} style={{
                        padding: '10px 24px', background: '#1E293B', color: '#fff',
                        border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: 14
                    }}>
                        Ir al Login
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div style={{ display: 'flex', minHeight: '100vh', fontFamily: "'Plus Jakarta Sans', sans-serif", background: '#F8FAFC' }}>
            <RegistroPanelIzquierdo empresa={invitacion?.empresa} />
            <RegistroForm
                token={token}
                emailSugerido={invitacion?.email_sugerido}
                departamentos={invitacion?.departamentos}
            />
        </div>
    );
}

export default Registro;
