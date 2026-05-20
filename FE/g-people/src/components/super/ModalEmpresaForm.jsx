import { useState, useEffect } from 'react';
import { crearEmpresa, actualizarEmpresa } from '../../services/empresaService';

function ModalEmpresaForm({ empresa, onCerrar, onGuardado }) {
    const esEdicion = !!empresa;
    const [form, setForm] = useState({ nombre: '', logo_url: '', activa: true });
    const [error, setError] = useState('');
    const [cargando, setCargando] = useState(false);

    useEffect(() => {
        if (empresa) {
            setForm({ nombre: empresa.nombre || '', logo_url: empresa.logo_url || '', activa: empresa.activa ?? true });
        }
    }, [empresa]);

    const validar = () => {
        if (!form.nombre.trim()) return 'El nombre de la empresa es requerido';
        if (form.nombre.trim().length < 2) return 'El nombre debe tener al menos 2 caracteres';
        return null;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const err = validar();
        if (err) { setError(err); return; }
        setError('');
        setCargando(true);
        try {
            const datos = {
                nombre: form.nombre.trim(),
                logo_url: form.logo_url.trim() || null,
                activa: form.activa
            };
            if (esEdicion) {
                await actualizarEmpresa(empresa.id, datos);
            } else {
                await crearEmpresa(datos);
            }
            onGuardado();
        } catch (e) {
            setError(e.message || 'Error al guardar la empresa');
        } finally {
            setCargando(false);
        }
    };

    const inputStyle = {
        width: '100%', padding: '10px 14px', border: '1.5px solid #E2E8F0',
        borderRadius: 8, fontSize: 13, outline: 'none', color: '#1E293B', boxSizing: 'border-box'
    };

    return (
        <div
            onClick={onCerrar}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 24 }}>
            <div
                onClick={e => e.stopPropagation()}
                style={{ background: '#fff', borderRadius: 16, width: '100%', maxWidth: 460, boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}>

                <div style={{ padding: '24px 28px', borderBottom: '1px solid #F1F5F9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800, color: '#1E293B' }}>
                            {esEdicion ? 'Editar Empresa' : 'Nueva Empresa'}
                        </h2>
                        <p style={{ margin: 0, fontSize: 12, color: '#94A3B8' }}>
                            {esEdicion ? `Editando: ${empresa.nombre}` : 'Agregar empresa al portfolio'}
                        </p>
                    </div>
                    <button onClick={onCerrar} style={{ width: 36, height: 36, borderRadius: 8, background: '#F1F5F9', border: 'none', fontSize: 18, cursor: 'pointer', color: '#64748B' }}>×</button>
                </div>

                <form onSubmit={handleSubmit} style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <div>
                        <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 6 }}>
                            Nombre de la empresa *
                        </label>
                        <input
                            type="text"
                            placeholder="Ej: Garnier & Garnier"
                            value={form.nombre}
                            onChange={e => setForm(f => ({ ...f, nombre: e.target.value }))}
                            style={inputStyle}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 6 }}>
                            URL del logo <span style={{ fontWeight: 400, color: '#94A3B8' }}>(opcional)</span>
                        </label>
                        <input
                            type="url"
                            placeholder="https://empresa.com/logo.png"
                            value={form.logo_url}
                            onChange={e => setForm(f => ({ ...f, logo_url: e.target.value }))}
                            style={inputStyle}
                        />
                    </div>

                    {esEdicion && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <input
                                type="checkbox"
                                id="activa"
                                checked={form.activa}
                                onChange={e => setForm(f => ({ ...f, activa: e.target.checked }))}
                                style={{ width: 16, height: 16, cursor: 'pointer' }}
                            />
                            <label htmlFor="activa" style={{ fontSize: 13, fontWeight: 600, color: '#374151', cursor: 'pointer' }}>
                                Empresa activa
                            </label>
                        </div>
                    )}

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
                            {cargando ? 'Guardando...' : esEdicion ? 'Guardar Cambios' : 'Crear Empresa'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default ModalEmpresaForm;
