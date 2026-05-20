import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registro } from '../../services/authService';

function RegistroForm({ token, emailSugerido, departamentos }) {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        nombre: '', email: emailSugerido || '', password: '', confirmar: '', departamento_id: ''
    });
    const [error, setError] = useState('');
    const [cargando, setCargando] = useState(false);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const validar = () => {
        if (!form.nombre.trim()) return 'El nombre es requerido';
        if (form.nombre.trim().length < 3) return 'El nombre debe tener al menos 3 caracteres';
        if (!form.email.trim()) return 'El correo electrónico es requerido';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return 'Ingresá un correo electrónico válido';
        if (!form.password) return 'La contraseña es requerida';
        if (form.password.length < 8) return 'La contraseña debe tener al menos 8 caracteres';
        if (form.password !== form.confirmar) return 'Las contraseñas no coinciden';
        return null;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const errorValidacion = validar();
        if (errorValidacion) { setError(errorValidacion); return; }
        setError('');
        setCargando(true);
        try {
            await registro({
                nombre: form.nombre.trim(),
                email: form.email.trim(),
                password: form.password,
                token_invitacion: token,
                departamento_id: form.departamento_id || undefined
            });
            navigate('/inicio');
        } catch (err) {
            setError(err.message);
        } finally {
            setCargando(false);
        }
    };

    return (
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '48px' }}>
            <div style={{ width: '100%', maxWidth: 440 }}>
                <h2 style={{ fontSize: 24, fontWeight: 800, color: '#1E293B', margin: '0 0 24px' }}>
                    Crear cuenta
                </h2>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

                    <div>
                        <label style={labelStyle}>Nombre completo</label>
                        <input name="nombre" value={form.nombre} onChange={handleChange}
                            placeholder="Tu nombre" required style={inputStyle} />
                    </div>

                    <div>
                        <label style={labelStyle}>Correo electrónico</label>
                        <input name="email" type="email" value={form.email} onChange={handleChange}
                            placeholder="tu@empresa.com" required readOnly={!!emailSugerido}
                            style={{ ...inputStyle, background: emailSugerido ? '#F1F5F9' : '#F8FAFC' }} />
                    </div>

                    {departamentos?.length > 0 && (
                        <div>
                            <label style={labelStyle}>Departamento</label>
                            <select name="departamento_id" value={form.departamento_id}
                                onChange={handleChange} style={inputStyle}>
                                <option value="">Selecciona tu departamento</option>
                                {departamentos.map(d => (
                                    <option key={d.id} value={d.id}>{d.nombre}</option>
                                ))}
                            </select>
                        </div>
                    )}

                    <div>
                        <label style={labelStyle}>Contraseña</label>
                        <input name="password" type="password" value={form.password}
                            onChange={handleChange} placeholder="Mínimo 8 caracteres"
                            required minLength={8} style={inputStyle} />
                    </div>

                    <div>
                        <label style={labelStyle}>Confirmar contraseña</label>
                        <input name="confirmar" type="password" value={form.confirmar}
                            onChange={handleChange} placeholder="Repite tu contraseña"
                            required style={inputStyle} />
                    </div>

                    {error && (
                        <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 8, padding: '10px 14px' }}>
                            <p style={{ margin: 0, fontSize: 13, color: '#EF4444' }}>⚠ {error}</p>
                        </div>
                    )}

                    <button type="submit" disabled={cargando} style={{
                        padding: '14px', background: cargando ? '#475569' : '#1E293B', color: '#fff',
                        border: 'none', borderRadius: 10, fontSize: 15, fontWeight: 700,
                        cursor: cargando ? 'not-allowed' : 'pointer', marginTop: 4
                    }}>
                        {cargando ? 'Creando cuenta...' : 'Crear cuenta →'}
                    </button>

                    <p style={{ textAlign: 'center', fontSize: 13, color: '#94A3B8', margin: 0 }}>
                        ¿Ya tienes cuenta?{' '}
                        <span onClick={() => navigate('/login')}
                            style={{ color: '#1E293B', fontWeight: 600, cursor: 'pointer' }}>
                            Inicia sesión
                        </span>
                    </p>
                </form>
            </div>
        </div>
    );
}

const labelStyle = { display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 };
const inputStyle = {
    width: '100%', padding: '11px 14px', borderRadius: 10, border: '1.5px solid #E2E8F0',
    fontSize: 14, outline: 'none', boxSizing: 'border-box', color: '#1E293B'
};

export default RegistroForm;
