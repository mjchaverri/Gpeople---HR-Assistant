import { NavLink, useNavigate } from 'react-router-dom';
import { logout, getUsuarioLocal } from '../../services/authService';

const NAV = [
    { to: '/inicio',       label: 'Inicio',       icon: '⌂' },
    { to: '/mi-bienestar', label: 'Mi Bienestar',  icon: '♡' },
    { to: '/chatbot',      label: 'Asistente HR',  icon: '💬' },
    { to: '/ayuda',        label: 'Ayuda',         icon: '?' },
];

function SidebarColaborador() {
    const navigate = useNavigate();
    const usuario = getUsuarioLocal();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <aside style={{
            width: 220, background: '#fff', borderRight: '1px solid #E2E8F0',
            display: 'flex', flexDirection: 'column', padding: '24px 0',
            position: 'fixed', height: '100vh'
        }}>
            <div style={{ padding: '0 24px 32px' }}>
                <span style={{ fontSize: 20, fontWeight: 700, color: '#1E293B' }}>Gpeople</span>
            </div>

            <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4, padding: '0 12px' }}>
                {NAV.map(({ to, label, icon }) => (
                    <NavLink key={to} to={to} style={({ isActive }) => ({
                        display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px',
                        borderRadius: 8, textDecoration: 'none', fontSize: 14, fontWeight: 500,
                        color: isActive ? '#1E293B' : '#64748B',
                        background: isActive ? '#F1F5F9' : 'transparent',
                        borderLeft: isActive ? '3px solid #1E293B' : '3px solid transparent',
                    })}>
                        <span>{icon}</span>
                        {label}
                    </NavLink>
                ))}
            </nav>

            <div style={{ padding: '16px 24px', borderTop: '1px solid #E2E8F0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                    <div style={{
                        width: 36, height: 36, borderRadius: '50%', background: '#E9D5FF',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 14, fontWeight: 700, color: '#6B21A8'
                    }}>
                        {usuario?.nombre?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: '#1E293B' }}>{usuario?.nombre}</p>
                        <p style={{ margin: 0, fontSize: 11, color: '#94A3B8' }}>Colaborador</p>
                    </div>
                </div>
                <button onClick={handleLogout} style={{
                    width: '100%', background: 'none', border: 'none', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#64748B', padding: '6px 0'
                }}>
                    ↪ Cerrar Sesión
                </button>
            </div>
        </aside>
    );
}

export default SidebarColaborador;
