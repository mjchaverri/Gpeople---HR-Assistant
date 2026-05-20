import { useState, useEffect } from 'react';
import { getEmpresas } from '../../services/empresaService';

function TablaEmpresas({ onCrear, onEditar, recarga }) {
    const [empresas, setEmpresas] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [busqueda, setBusqueda] = useState('');

    const cargar = () => {
        setCargando(true);
        getEmpresas()
            .then(setEmpresas)
            .catch(() => setEmpresas([]))
            .finally(() => setCargando(false));
    };

    useEffect(() => { cargar(); }, [recarga]);

    const filtradas = empresas.filter(e =>
        e.nombre?.toLowerCase().includes(busqueda.toLowerCase())
    );

    const formatFecha = (fecha) =>
        new Date(fecha).toLocaleDateString('es-CR', { day: 'numeric', month: 'short', year: 'numeric' });

    return (
        <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #E2E8F0', overflow: 'hidden' }}>
            <div style={{ padding: '16px 24px', borderBottom: '1px solid #F1F5F9', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                <div>
                    <h3 style={{ margin: '0 0 2px', fontSize: 15, fontWeight: 700, color: '#1E293B' }}>Empresas Registradas</h3>
                    <p style={{ margin: 0, fontSize: 12, color: '#94A3B8' }}>
                        {empresas.length} empresa{empresas.length !== 1 ? 's' : ''} en el sistema
                    </p>
                </div>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <input
                        value={busqueda}
                        onChange={e => setBusqueda(e.target.value)}
                        placeholder="Buscar empresa..."
                        style={{
                            padding: '8px 14px', border: '1.5px solid #E2E8F0', borderRadius: 8,
                            fontSize: 13, outline: 'none', width: 200, color: '#1E293B'
                        }}
                    />
                    <button onClick={onCrear} style={{
                        padding: '8px 18px', background: '#1E293B', color: '#fff',
                        border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer'
                    }}>
                        + Nueva
                    </button>
                </div>
            </div>

            {cargando ? (
                <div style={{ padding: 40, textAlign: 'center' }}>
                    <p style={{ color: '#94A3B8', fontSize: 13 }}>Cargando empresas...</p>
                </div>
            ) : filtradas.length === 0 ? (
                <div style={{ padding: 40, textAlign: 'center' }}>
                    <p style={{ color: '#94A3B8', fontSize: 13, margin: 0 }}>
                        {busqueda ? 'Sin resultados.' : 'No hay empresas registradas.'}
                    </p>
                </div>
            ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ background: '#F8FAFC' }}>
                            {['Empresa', 'Fecha de registro', 'Estado', 'Acción'].map(h => (
                                <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                                    {h}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {filtradas.map((emp, i) => (
                            <tr key={emp.id} style={{ borderTop: '1px solid #F1F5F9', background: i % 2 === 0 ? '#fff' : '#FAFAFA' }}>
                                <td style={{ padding: '14px 16px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                        <div style={{
                                            width: 38, height: 38, borderRadius: 10,
                                            background: emp.logo_url ? 'transparent' : '#F1F5F9',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            overflow: 'hidden', flexShrink: 0
                                        }}>
                                            {emp.logo_url
                                                ? <img src={emp.logo_url} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                                                : <span style={{ fontSize: 18 }}>🏢</span>
                                            }
                                        </div>
                                        <div>
                                            <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: '#1E293B' }}>{emp.nombre}</p>
                                            <p style={{ margin: 0, fontSize: 11, color: '#94A3B8' }}>ID: {emp.id}</p>
                                        </div>
                                    </div>
                                </td>
                                <td style={{ padding: '14px 16px' }}>
                                    <span style={{ fontSize: 13, color: '#64748B' }}>{formatFecha(emp.createdAt)}</span>
                                </td>
                                <td style={{ padding: '14px 16px' }}>
                                    <span style={{
                                        fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 20,
                                        color: emp.activa ? '#22C55E' : '#94A3B8',
                                        background: emp.activa ? '#F0FDF4' : '#F1F5F9'
                                    }}>
                                        {emp.activa ? '● Activa' : '○ Inactiva'}
                                    </span>
                                </td>
                                <td style={{ padding: '14px 16px' }}>
                                    <button
                                        onClick={() => onEditar(emp)}
                                        style={{
                                            padding: '6px 14px', background: '#F8FAFC', color: '#1E293B',
                                            border: '1.5px solid #E2E8F0', borderRadius: 6, fontSize: 12,
                                            fontWeight: 600, cursor: 'pointer'
                                        }}>
                                        Editar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default TablaEmpresas;
