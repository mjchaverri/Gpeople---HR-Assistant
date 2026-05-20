import { useState, useEffect } from 'react';
import { getUsuarios, actualizarUsuario } from '../../../services/usuarioService';

const ROL_BADGE = {
    colaborador:   { label: 'Colaborador',   color: '#2563EB', bg: '#DBEAFE' },
    admin_empresa: { label: 'Administrador', color: '#7C3AED', bg: '#EDE9FE' },
    super_admin:   { label: 'Super Admin',   color: '#0F172A', bg: '#E2E8F0' },
};

function TablaColaboradores({ onCrear, recarga }) {
    const [usuarios, setUsuarios] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [toggling, setToggling] = useState(null);
    const [busqueda, setBusqueda] = useState('');

    const cargar = () => {
        setCargando(true);
        getUsuarios()
            .then(setUsuarios)
            .catch(() => setUsuarios([]))
            .finally(() => setCargando(false));
    };

    useEffect(() => { cargar(); }, [recarga]);

    const handleToggle = async (usuario) => {
        setToggling(usuario.id);
        try {
            await actualizarUsuario(usuario.id, { activo: !usuario.activo });
            cargar();
        } catch {
        } finally {
            setToggling(null);
        }
    };

    const filtrados = usuarios.filter(u =>
        u.nombre?.toLowerCase().includes(busqueda.toLowerCase()) ||
        u.email?.toLowerCase().includes(busqueda.toLowerCase())
    );

    return (
        <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #E2E8F0', overflow: 'hidden' }}>
            <div style={{ padding: '16px 24px', borderBottom: '1px solid #F1F5F9', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                <div>
                    <h3 style={{ margin: '0 0 2px', fontSize: 15, fontWeight: 700, color: '#1E293B' }}>
                        Colaboradores
                    </h3>
                    <p style={{ margin: 0, fontSize: 12, color: '#94A3B8' }}>
                        {usuarios.length} usuario{usuarios.length !== 1 ? 's' : ''} registrados
                    </p>
                </div>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <input
                        value={busqueda}
                        onChange={e => setBusqueda(e.target.value)}
                        placeholder="Buscar por nombre o correo..."
                        style={{
                            padding: '8px 14px', border: '1.5px solid #E2E8F0', borderRadius: 8,
                            fontSize: 13, outline: 'none', width: 220, color: '#1E293B'
                        }}
                    />
                    <button onClick={onCrear} style={{
                        padding: '8px 18px', background: '#1E293B', color: '#fff',
                        border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer'
                    }}>
                        + Nuevo
                    </button>
                </div>
            </div>

            {cargando ? (
                <div style={{ padding: 40, textAlign: 'center' }}>
                    <p style={{ color: '#94A3B8', fontSize: 13 }}>Cargando colaboradores...</p>
                </div>
            ) : filtrados.length === 0 ? (
                <div style={{ padding: 40, textAlign: 'center' }}>
                    <p style={{ color: '#94A3B8', fontSize: 13, margin: 0 }}>
                        {busqueda ? 'Sin resultados para esa búsqueda.' : 'No hay colaboradores registrados.'}
                    </p>
                </div>
            ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ background: '#F8FAFC' }}>
                            {['Nombre', 'Correo', 'Departamento', 'Rol', 'Estado', 'Acción'].map(h => (
                                <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                                    {h}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {filtrados.map((u, i) => {
                            const rolBadge = ROL_BADGE[u.rol] || ROL_BADGE.colaborador;
                            return (
                                <tr key={u.id} style={{ borderTop: '1px solid #F1F5F9', background: i % 2 === 0 ? '#fff' : '#FAFAFA' }}>
                                    <td style={{ padding: '12px 16px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                            <div style={{
                                                width: 32, height: 32, borderRadius: '50%', background: '#E2E8F0',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                fontSize: 13, fontWeight: 700, color: '#64748B', flexShrink: 0
                                            }}>
                                                {u.nombre?.charAt(0).toUpperCase()}
                                            </div>
                                            <span style={{ fontSize: 13, fontWeight: 600, color: '#1E293B' }}>{u.nombre}</span>
                                        </div>
                                    </td>
                                    <td style={{ padding: '12px 16px' }}>
                                        <span style={{ fontSize: 13, color: '#64748B' }}>{u.email}</span>
                                    </td>
                                    <td style={{ padding: '12px 16px' }}>
                                        <span style={{ fontSize: 13, color: '#64748B' }}>{u.Departamento?.nombre || '—'}</span>
                                    </td>
                                    <td style={{ padding: '12px 16px' }}>
                                        <span style={{ fontSize: 11, fontWeight: 600, color: rolBadge.color, background: rolBadge.bg, padding: '3px 8px', borderRadius: 20 }}>
                                            {rolBadge.label}
                                        </span>
                                    </td>
                                    <td style={{ padding: '12px 16px' }}>
                                        <span style={{
                                            fontSize: 11, fontWeight: 600, padding: '3px 8px', borderRadius: 20,
                                            color: u.activo ? '#22C55E' : '#94A3B8',
                                            background: u.activo ? '#F0FDF4' : '#F1F5F9'
                                        }}>
                                            {u.activo ? '● Activo' : '○ Inactivo'}
                                        </span>
                                    </td>
                                    <td style={{ padding: '12px 16px' }}>
                                        <button
                                            onClick={() => handleToggle(u)}
                                            disabled={toggling === u.id}
                                            style={{
                                                padding: '5px 12px', fontSize: 12, fontWeight: 600,
                                                border: '1.5px solid #E2E8F0', borderRadius: 6,
                                                background: '#fff', color: '#64748B',
                                                cursor: toggling === u.id ? 'not-allowed' : 'pointer',
                                                opacity: toggling === u.id ? 0.6 : 1
                                            }}>
                                            {toggling === u.id ? '...' : u.activo ? 'Desactivar' : 'Activar'}
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default TablaColaboradores;
