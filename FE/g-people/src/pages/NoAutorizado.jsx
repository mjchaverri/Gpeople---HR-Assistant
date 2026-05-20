import { useNavigate } from 'react-router-dom';
import { getUsuarioLocal } from '../services/authService';

function NoAutorizado() {
    const navigate = useNavigate();
    const usuario = getUsuarioLocal();

    const handleVolver = () => {
        if (!usuario) return navigate('/login');
        if (usuario.rol === 'super_admin') navigate('/super/dashboard');
        else if (usuario.rol === 'admin_empresa') navigate('/admin/dashboard');
        else navigate('/inicio');
    };

    return (
        <div style={{
            display: 'flex', justifyContent: 'center', alignItems: 'center',
            minHeight: '100vh', background: '#F8FAFC', fontFamily: "'Plus Jakarta Sans', sans-serif"
        }}>
            <div style={{ textAlign: 'center', maxWidth: 400 }}>
                <div style={{ fontSize: 56, marginBottom: 16 }}>🔒</div>
                <h2 style={{ fontSize: 24, fontWeight: 800, color: '#1E293B', marginBottom: 8 }}>
                    Acceso denegado
                </h2>
                <p style={{ color: '#64748B', marginBottom: 24, fontSize: 14 }}>
                    No tienes permisos para ver esta página.
                </p>
                <button onClick={handleVolver} style={{
                    padding: '10px 28px', background: '#1E293B', color: '#fff', border: 'none',
                    borderRadius: 8, cursor: 'pointer', fontSize: 14, fontWeight: 600
                }}>
                    Volver al inicio
                </button>
            </div>
        </div>
    );
}

export default NoAutorizado;
