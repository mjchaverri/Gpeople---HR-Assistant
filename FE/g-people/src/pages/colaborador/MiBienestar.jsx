import { useState } from 'react';
import CheckinWizard from '../../components/colaborador/checkin/CheckinWizard';
import HistorialEmocional from '../../components/colaborador/HistorialEmocional';

function MiBienestar() {
    const [vista, setVista] = useState('checkin'); // 'checkin' | 'historial'

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 32 }}>
                <div>
                    <h1 style={{ fontSize: 24, fontWeight: 800, color: '#1E293B', margin: '0 0 4px' }}>
                        Mi Bienestar
                    </h1>
                    <p style={{ color: '#64748B', fontSize: 14, margin: 0 }}>
                        Registrá tu estado emocional del día
                    </p>
                </div>

                <div style={{ display: 'flex', background: '#F1F5F9', borderRadius: 10, padding: 4, gap: 4 }}>
                    {[['checkin', 'Check-in'], ['historial', 'Historial']].map(([v, label]) => (
                        <button key={v} onClick={() => setVista(v)} style={{
                            padding: '8px 18px', borderRadius: 8, border: 'none', fontSize: 13,
                            fontWeight: 600, cursor: 'pointer',
                            background: vista === v ? '#fff' : 'transparent',
                            color: vista === v ? '#1E293B' : '#64748B',
                            boxShadow: vista === v ? '0 1px 4px rgba(0,0,0,0.08)' : 'none'
                        }}>
                            {label}
                        </button>
                    ))}
                </div>
            </div>

            <div style={{ background: '#fff', borderRadius: 16, padding: 32, border: '1px solid #E2E8F0', maxWidth: 680 }}>
                {vista === 'checkin' ? (
                    <CheckinWizard onCompletado={() => setVista('historial')} />
                ) : (
                    <HistorialEmocional />
                )}
            </div>
        </div>
    );
}

export default MiBienestar;
