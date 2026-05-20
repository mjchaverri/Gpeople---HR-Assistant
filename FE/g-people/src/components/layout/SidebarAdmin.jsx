import { NavLink, useNavigate } from 'react-router-dom';
import { logout, getUsuarioLocal } from '../../services/authService';

const NAV_ADMIN = [
    { to: '/admin/dashboard',    label: 'Dashboard',     icon: '▦' },
    { to: '/admin/colaboradores', label: 'Colaboradores', icon: '👥' },
    { to: '/admin/casos',        label: 'Casos',         icon: '⚠' },
    { to: '/admin/documentos',   label: 'Documentos',    icon: '📄' },
    { to: '/admin/invitaciones', label: 'Invitaciones',  icon: '✉' },
];

const NAV_SUPER = [
    { to: '/super/dashboard',  label: 'Global Overview', icon: '▦' },
    { to: '/super/empresas',   label: 'Empresas',        icon: '🏢' },
    { to: '/super/casos',      label: 'Casos',           icon: '⚠' },
    { to: '/super/documentos', label: 'Knowledge Base',  icon: '📚' },
];

function SidebarAdmin() {
    const navigate = useNavigate();
    const usuario = getUsuarioLocal();
    const esSuper = usuario?.rol === 'super_admin';
    const nav = esSuper ? NAV_SUPER : NAV_ADMIN;

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <aside style={{
            width: 220, background: '#1E293B', display: 'flex', flexDirection: 'column',
            padding: '24px 0', position: 'fixed', height: '100vh'
        }}>
            <div style={{ padding: '0 24px 32px', display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{
                    width: 32, height: 32, background: '#E9D5FF', borderRadius: 8,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: 800, fontSize: 16, color: '#1E293B'
                }}>G</div>
                <span style={{ fontSize: 16, fontWeight: 700, color: '#F8FAFC' }}>
                    {esSuper ? 'Admin Panel' : 'Gpeople'}
                </span>
            </div>

            <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2, padding: '0 12px' }}>
                {nav.map(({ to, label, icon }) => (
                    <NavLink key={to} to={to} style={({ isActive }) => ({
                        display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px',
                        borderRadius: 8, textDecoration: 'none', fontSize: 14, fontWeight: 500,
                        color: isActive ? '#F8FAFC' : '#94A3B8',
                        background: isActive ? 'rgba(255,255,255,0.08)' : 'transparent',
                    })}>
                        <span style={{ fontSize: 16 }}>{icon}</span>
                        {label}
                    </NavLink>
                ))}
            </nav>

            <div style={{ padding: '16px 24px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                    <div style={{
                        width: 36, height: 36, borderRadius: '50%', background: '#334155',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 14, fontWeight: 700, color: '#E9D5FF'
                    }}>
                        {usuario?.nombre?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: '#F8FAFC' }}>{usuario?.nombre}</p>
                        <p style={{ margin: 0, fontSize: 11, color: '#64748B' }}>
                            {esSuper ? 'Super Admin' : 'Admin Empresa'}
                        </p>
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

export default SidebarAdmin;
