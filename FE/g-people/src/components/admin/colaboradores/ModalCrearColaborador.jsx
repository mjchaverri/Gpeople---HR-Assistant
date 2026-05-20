import { useState, useEffect } from 'react';
import { crearUsuario } from '../../../services/usuarioService';
import { getDepartamentos } from '../../../services/departamentoService';
import { getUsuarioLocal } from '../../../services/authService';

const CAMPO = (label, name, type = 'text', placeholder = '') => ({ label, name, type, placeholder });

const CAMPOS = [
    CAMPO('Nombre completo', 'nombre', 'text', 'Ej: María García'),
    CAMPO('Correo electrónico', 'email', 'email', 'correo@empresa.com'),
    CAMPO('Contraseña temporal', 'password', 'password', 'Mínimo 8 caracteres'),
];

function ModalCrearColaborador({ onCerrar, onCreado }) {
    const [form, setForm] = useState({ nombre: '', email: '', password: '', departamento_id: '', rol: 'colaborador' });
    const [departamentos, setDepartamentos] = useState([]);
    const [error, setError] = useState('');
    const [cargando, setCargando] = useState(false);
    const usuario = getUsuarioLocal();

    useEffect(() => {
        getDepartamentos(usuario?.empresa_id)
            .then(setDepartamentos)
            .catch(() => setDepartamentos([]));
    }, []);

    const validar = () => {
        if (!form.nombre.trim()) return 'El nombre es requerido';
        if (form.nombre.trim().length < 3) return 'El nombre debe tener al menos 3 caracteres';
        if (!form.email.trim()) return 'El correo electrónico es requerido';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return 'Ingresá un correo válido';
        if (!form.password) return 'La contraseña es requerida';
        if (form.password.length < 8) return 'La contraseña debe tener al menos 8 caracteres';
        if (!form.departamento_id) return 'Seleccioná un departamento';
        return null;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const err = validar();
        if (err) { setError(err); return; }
        setError('');
        setCargando(true);
        try {
            await crearUsuario({
                nombre: form.nombre.trim(),
                email: form.email.trim(),
                password: form.password,
                departamento_id: form.departamento_id,
                rol: form.rol,
                empresa_id: usuario?.empresa_id
            });
            onCreado();
        } catch (e) {
            setError(e.message || 'Error al crear el colaborador');
        } finally {
            setCargando(false);
        }
    };

    const inputStyle = {
        width: '100%', padding: '10px 14px', border: '1.5px solid #E2E8F0',
        borderRadius: 8, fontSize: 13, outline: 'none', color: '#1E293B',
        boxSizing: 'border-box'
    };

    return (
        <div
            onClick={onCerrar}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 24 }}>
            <div
                onClick={e => e.stopPropagation()}
                style={{ background: '#fff', borderRadius: 16, width: '100%', maxWidth: 480, boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}>

                <div style={{ padding: '24px 28px', borderBottom: '1px solid #F1F5F9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800, color: '#1E293B' }}>Nuevo Colaborador</h2>
                        <p style={{ margin: 0, fontSize: 12, color: '#94A3B8' }}>Crear cuenta directamente</p>
                    </div>
                    <button onClick={onCerrar} style={{ width: 36, height: 36, borderRadius: 8, background: '#F1F5F9', border: 'none', fontSize: 18, cursor: 'pointer', color: '#64748B' }}>×</button>
                </div>

                <form onSubmit={handleSubmit} style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 16 }}>
                    {CAMPOS.map(({ label, name, type, placeholder }) => (
                        <div key={name}>
                            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 6 }}>{label}</label>
                            <input
                                type={type}
                                placeholder={placeholder}
                                value={form[name]}
                                onChange={e => setForm(f => ({ ...f, [name]: e.target.value }))}
                                style={inputStyle}
                            />
                        </div>
                    ))}

                    <div>
                        <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Departamento</label>
                        <select
                            value={form.departamento_id}
                            onChange={e => setForm(f => ({ ...f, departamento_id: e.target.value }))}
                            style={{ ...inputStyle, background: '#fff' }}>
                            <option value="">Seleccionar departamento...</option>
                            {departamentos.map(d => (
                                <option key={d.id} value={d.id}>{d.nombre}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Rol</label>
                        <select
                            value={form.rol}
                            onChange={e => setForm(f => ({ ...f, rol: e.target.value }))}
                            style={{ ...inputStyle, background: '#fff' }}>
                            <option value="colaborador">Colaborador</option>
                            <option value="admin_empresa">Administrador</option>
                        </select>
                    </div>

                    {error && (
                        <p style={{ margin: 0, fontSize: 13, color: '#EF4444', background: '#FEF2F2', padding: '10px 14px', borderRadius: 8 }}>
                            {error}
                        </p>
                    )}

                    <div style={{ display: 'flex', gap: 10, paddingTop: 4 }}>
                        <button type="button" onClick={onCerrar} style={{
                            flex: 1, padding: '11px', background: '#F8FAFC', color: '#64748B',
                            border: '1.5px solid #E2E8F0', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer'
                        }}>
                            Cancelar
                        </button>
                        <button type="submit" disabled={cargando} style={{
                            flex: 2, padding: '11px', background: '#1E293B', color: '#fff',
                            border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 700,
                            cursor: cargando ? 'not-allowed' : 'pointer', opacity: cargando ? 0.7 : 1
                        }}>
                            {cargando ? 'Creando...' : 'Crear Colaborador'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default ModalCrearColaborador;
