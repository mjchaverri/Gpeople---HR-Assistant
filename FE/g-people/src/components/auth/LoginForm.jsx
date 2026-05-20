import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../../services/authService';

function LoginForm() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ email: '', password: '' });
    const [mostrarPassword, setMostrarPassword] = useState(false);
    const [error, setError] = useState('');
    const [cargando, setCargando] = useState(false);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const validar = () => {
        if (!form.email.trim()) return 'El correo electrónico es requerido';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return 'Ingresá un correo electrónico válido';
        if (!form.password.trim()) return 'La contraseña es requerida';
        if (form.password.length < 6) return 'La contraseña debe tener al menos 6 caracteres';
        return null;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const errorValidacion = validar();
        if (errorValidacion) { setError(errorValidacion); return; }
        setError('');
        setCargando(true);
        try {
            const data = await login(form.email.trim(), form.password);
            const rol = data.usuario.rol;
            if (rol === 'super_admin') navigate('/super/dashboard');
            else if (rol === 'admin_empresa') navigate('/admin/dashboard');
            else navigate('/inicio');
        } catch (err) {
            setError(err.message || 'Credenciales inválidas');
        } finally {
            setCargando(false);
        }
    };

    return (
        <div style={{
            flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center',
            alignItems: 'center', padding: '48px', background: '#fff', position: 'relative'
        }}>
            <div style={{ width: '100%', maxWidth: 420 }}>
                <h2 style={{ fontSize: 28, fontWeight: 800, color: '#1E293B', margin: '0 0 8px' }}>
                    Bienvenido a tu espacio de bienestar
                </h2>
                <p style={{ color: '#64748B', fontSize: 14, margin: '0 0 32px' }}>
                    Ingresa tus credenciales para continuar.
                </p>

                <form onSubmit={handleSubmit}>
                    {/* Email */}
                    <div style={{ marginBottom: 20 }}>
                        <label style={labelStyle}>Correo Electrónico</label>
                        <div style={{ position: 'relative' }}>
                            <span style={iconStyle}>✉</span>
                            <input
                                type="email" name="email" value={form.email}
                                onChange={handleChange} placeholder="alex@empresa.com" required
                                style={inputStyle}
                            />
                        </div>
                    </div>

                    {/* Contraseña */}
                    <div style={{ marginBottom: 24 }}>
                        <label style={labelStyle}>Contraseña</label>
                        <div style={{ position: 'relative' }}>
                            <span style={iconStyle}>🔒</span>
                            <input
                                type={mostrarPassword ? 'text' : 'password'} name="password"
                                value={form.password} onChange={handleChange}
                                placeholder="••••••••" required
                                style={{ ...inputStyle, paddingRight: 42 }}
                            />
                            <button type="button" onClick={() => setMostrarPassword(!mostrarPassword)}
                                style={togglePasswordStyle}>
                                {mostrarPassword ? '🙈' : '👁'}
                            </button>
                        </div>
                    </div>

                    {error && (
                        <div style={errorBoxStyle}>
                            <p style={{ margin: 0, fontSize: 13, color: '#EF4444' }}>⚠ {error}</p>
                        </div>
                    )}

                    <button type="submit" disabled={cargando} style={{
                        ...btnPrimaryStyle,
                        background: cargando ? '#475569' : '#1E293B',
                        cursor: cargando ? 'not-allowed' : 'pointer'
                    }}>
                        {cargando ? 'Ingresando...' : 'Iniciar Sesión →'}
                    </button>
                </form>

                <p style={{ marginTop: 24, fontSize: 13, color: '#94A3B8', textAlign: 'center' }}>
                    ¿Aún no tienes acceso?{' '}
                    <span style={{ color: '#1E293B', fontWeight: 600 }}>Contacta a RRHH</span>
                </p>
            </div>

            {/* Footer */}
            <div style={{ position: 'absolute', bottom: 24, display: 'flex', gap: 16, alignItems: 'center' }}>
                <span style={{ fontSize: 12, color: '#94A3B8', display: 'flex', alignItems: 'center', gap: 4 }}>
                    <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#22C55E', display: 'inline-block' }} />
                    Sistemas en línea
                </span>
                <span style={{ fontSize: 12, color: '#94A3B8' }}>Privacidad</span>
                <span style={{ fontSize: 12, color: '#94A3B8' }}>Términos</span>
            </div>
        </div>
    );
}

const labelStyle = { display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 };
const iconStyle = { position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#94A3B8', fontSize: 16 };
const inputStyle = {
    width: '100%', padding: '12px 14px 12px 42px', borderRadius: 10,
    border: '1.5px solid #E2E8F0', fontSize: 14, outline: 'none',
    boxSizing: 'border-box', background: '#F8FAFC', color: '#1E293B'
};
const togglePasswordStyle = {
    position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
    background: 'none', border: 'none', cursor: 'pointer', color: '#94A3B8', fontSize: 16
};
const errorBoxStyle = {
    background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 8,
    padding: '10px 14px', marginBottom: 16
};
const btnPrimaryStyle = {
    width: '100%', padding: '14px', color: '#fff', border: 'none',
    borderRadius: 10, fontSize: 15, fontWeight: 700,
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8
};

export default LoginForm;
