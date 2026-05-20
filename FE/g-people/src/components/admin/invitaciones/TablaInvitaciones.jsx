import { useState, useEffect } from 'react';
import { getInvitaciones, revocarInvitacion } from '../../../services/invitacionService';
import { getUsuarioLocal } from '../../../services/authService';

function TablaInvitaciones({ recarga }) {
    const [invitaciones, setInvitaciones] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [revocando, setRevocando] = useState(null);
    const usuario = getUsuarioLocal();

    const cargar = () => {
        setCargando(true);
        getInvitaciones(usuario?.empresa_id)
            .then(setInvitaciones)
            .catch(() => setInvitaciones([]))
            .finally(() => setCargando(false));
    };

    useEffect(() => { cargar(); }, [recarga]);

    const handleRevocar = async (id) => {
        setRevocando(id);
        try {
            await revocarInvitacion(id);
            cargar();
        } catch {
        } finally {
            setRevocando(null);
        }
    };

    const formatFecha = (fecha) =>
        new Date(fecha).toLocaleDateString('es-CR', { day: 'numeric', month: 'short', year: 'numeric' });

    const estaVencida = (fecha) => new Date(fecha) < new Date();

    return (
        <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #E2E8F0', overflow: 'hidden' }}>
            <div style={{ padding: '16px 24px', borderBottom: '1px solid #F1F5F9' }}>
                <h3 style={{ margin: '0 0 2px', fontSize: 15, fontWeight: 700, color: '#1E293B' }}>Historial de Invitaciones</h3>
                <p style={{ margin: 0, fontSize: 12, color: '#94A3B8' }}>{invitaciones.length} invitación{invitaciones.length !== 1 ? 'es' : ''} generadas</p>
            </div>

            {cargando ? (
                <div style={{ padding: 32, textAlign: 'center' }}>
                    <p style={{ color: '#94A3B8', fontSize: 13 }}>Cargando invitaciones...</p>
                </div>
            ) : invitaciones.length === 0 ? (
                <div style={{ padding: 32, textAlign: 'center' }}>
                    <p style={{ color: '#94A3B8', fontSize: 13, margin: 0 }}>No hay invitaciones generadas.</p>
                </div>
            ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ background: '#F8FAFC' }}>
                            {['Destinatario', 'Token', 'Vence', 'Estado', 'Acción'].map(h => (
                                <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                                    {h}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {invitaciones.map((inv, i) => {
                            const vencida = estaVencida(inv.expires_at);
                            return (
                                <tr key={inv.id} style={{ borderTop: '1px solid #F1F5F9', background: i % 2 === 0 ? '#fff' : '#FAFAFA' }}>
                                    <td style={{ padding: '12px 16px' }}>
                                        <span style={{ fontSize: 13, color: '#1E293B', fontWeight: 500 }}>
                                            {inv.email || 'Enlace genérico'}
                                        </span>
                                    </td>
                                    <td style={{ padding: '12px 16px' }}>
                                        <code style={{ fontSize: 12, color: '#64748B', background: '#F1F5F9', padding: '2px 8px', borderRadius: 4 }}>
                                            {inv.token.substring(0, 12)}...
                                        </code>
                                    </td>
                                    <td style={{ padding: '12px 16px' }}>
                                        <span style={{ fontSize: 12, color: vencida ? '#EF4444' : '#64748B' }}>
                                            {formatFecha(inv.expires_at)}
                                        </span>
                                    </td>
                                    <td style={{ padding: '12px 16px' }}>
                                        <span style={{
                                            fontSize: 11, fontWeight: 600, padding: '3px 8px', borderRadius: 20,
                                            color: inv.usado ? '#94A3B8' : vencida ? '#EF4444' : '#22C55E',
                                            background: inv.usado ? '#F1F5F9' : vencida ? '#FEF2F2' : '#F0FDF4'
                                        }}>
                                            {inv.usado ? 'Usado' : vencida ? 'Vencido' : 'Activo'}
                                        </span>
                                    </td>
                                    <td style={{ padding: '12px 16px' }}>
                                        {!inv.usado && (
                                            <button
                                                onClick={() => handleRevocar(inv.id)}
                                                disabled={revocando === inv.id}
                                                style={{
                                                    padding: '5px 12px', background: '#FEF2F2', color: '#EF4444',
                                                    border: '1.5px solid #FECACA', borderRadius: 6, fontSize: 12,
                                                    fontWeight: 600, cursor: revocando === inv.id ? 'not-allowed' : 'pointer',
                                                    opacity: revocando === inv.id ? 0.6 : 1
                                                }}>
                                                {revocando === inv.id ? '...' : 'Revocar'}
                                            </button>
                                        )}
                                        {inv.usado && <span style={{ fontSize: 12, color: '#94A3B8' }}>—</span>}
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

export default TablaInvitaciones;
