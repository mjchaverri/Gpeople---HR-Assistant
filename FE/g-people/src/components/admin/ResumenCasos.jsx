import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getResumen } from '../../services/casoEscaladoService';
import { getUsuarioLocal } from '../../services/authService';

const ITEMS = [
    { key: 'pendientes', label: 'Pendientes',   sub: 'Requieren triage',      color: '#EF4444', bg: '#FEF2F2', icono: '🔴' },
    { key: 'atendidos',  label: 'En Proceso',   sub: 'Con especialistas',      color: '#F59E0B', bg: '#FFFBEB', icono: '🟡' },
    { key: 'cerrados',   label: 'Cerrados',      sub: 'Exitosos (30d)',         color: '#22C55E', bg: '#F0FDF4', icono: '🟢' },
];

function ResumenCasos() {
    const [resumen, setResumen] = useState({ pendientes: 0, atendidos: 0, cerrados: 0 });
    const [cargando, setCargando] = useState(true);
    const navigate = useNavigate();
    const usuario = getUsuarioLocal();

    useEffect(() => {
        getResumen(usuario?.empresa_id)
            .then(setResumen)
            .catch(() => {})
            .finally(() => setCargando(false));
    }, []);

    return (
        <div style={{ background: '#1E293B', borderRadius: 12, padding: 24, width: 280, flexShrink: 0 }}>
            <h3 style={{ margin: '0 0 4px', fontSize: 15, fontWeight: 700, color: '#F8FAFC' }}>
                Resumen de Casos
            </h3>
            <p style={{ margin: '0 0 20px', fontSize: 12, color: '#64748B' }}>
                Atención prioritaria requerida.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {ITEMS.map(({ key, label, sub, color, bg, icono }) => (
                    <div key={key} style={{
                        background: 'rgba(255,255,255,0.05)', borderRadius: 10,
                        padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12
                    }}>
                        <div style={{
                            width: 36, height: 36, borderRadius: 10, background: bg,
                            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0
                        }}>
                            {icono}
                        </div>
                        <div style={{ flex: 1 }}>
                            <p style={{ margin: '0 0 2px', fontSize: 13, fontWeight: 600, color: '#F8FAFC' }}>{label}</p>
                            <p style={{ margin: 0, fontSize: 11, color: '#64748B' }}>{sub}</p>
                        </div>
                        <span style={{ fontSize: 20, fontWeight: 800, color: '#F8FAFC' }}>
                            {cargando ? '—' : String(resumen[key]).padStart(2, '0')}
                        </span>
                    </div>
                ))}
            </div>

            <button onClick={() => navigate('/admin/casos')} style={{
                width: '100%', marginTop: 16, padding: '12px', background: '#fff',
                color: '#1E293B', border: 'none', borderRadius: 8, fontSize: 13,
                fontWeight: 700, cursor: 'pointer'
            }}>
                Ver Gestor de Casos
            </button>
        </div>
    );
}

export default ResumenCasos;
