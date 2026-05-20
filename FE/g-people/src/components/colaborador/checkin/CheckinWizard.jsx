import { useState } from 'react';
import { registrarCheckin } from '../../../services/registroEmocionalService';
import { getUsuarioLocal } from '../../../services/authService';
import Paso1Estado from './Paso1Estado';
import Paso2Factores from './Paso2Factores';
import Paso3Comentario from './Paso3Comentario';
import CheckinExito from './CheckinExito';

const PASOS = ['Estado', 'Factores', 'Comentario'];

function CheckinWizard({ onCompletado }) {
    const [paso, setPaso] = useState(0);
    const [form, setForm] = useState({ estado_emocional: '', factores: [], comentario_libre: '' });
    const [enviando, setEnviando] = useState(false);
    const [error, setError] = useState('');
    const [exito, setExito] = useState(false);

    const usuario = getUsuarioLocal();

    const puedeAvanzar = () => {
        if (paso === 0) return !!form.estado_emocional;
        if (paso === 1) return form.factores.length > 0;
        return true;
    };

    const handleSiguiente = async () => {
        if (paso < 2) {
            setPaso(paso + 1);
            return;
        }
        // Enviar en el último paso
        setEnviando(true);
        setError('');
        try {
            await registrarCheckin({
                departamento_id: usuario?.departamento_id,
                estado_emocional: form.estado_emocional,
                factores: form.factores,
                comentario_libre: form.comentario_libre || undefined
            });
            setExito(true);
        } catch (err) {
            setError(err.message);
        } finally {
            setEnviando(false);
        }
    };

    if (exito) {
        return <CheckinExito estadoEmocional={form.estado_emocional} onVolver={onCompletado} />;
    }

    return (
        <div style={{ maxWidth: 560 }}>
            {/* Indicador de pasos */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 32 }}>
                {PASOS.map((label, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{
                            width: 28, height: 28, borderRadius: '50%', fontSize: 12, fontWeight: 700,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            background: i < paso ? '#22C55E' : i === paso ? '#1E293B' : '#E2E8F0',
                            color: i <= paso ? '#fff' : '#94A3B8'
                        }}>
                            {i < paso ? '✓' : i + 1}
                        </div>
                        <span style={{ fontSize: 13, fontWeight: i === paso ? 600 : 400, color: i === paso ? '#1E293B' : '#94A3B8' }}>
                            {label}
                        </span>
                        {i < PASOS.length - 1 && (
                            <div style={{ width: 24, height: 2, background: i < paso ? '#22C55E' : '#E2E8F0', borderRadius: 2 }} />
                        )}
                    </div>
                ))}
            </div>

            {/* Contenido del paso actual */}
            <div style={{ marginBottom: 28 }}>
                {paso === 0 && (
                    <Paso1Estado valor={form.estado_emocional} onChange={(v) => setForm({ ...form, estado_emocional: v })} />
                )}
                {paso === 1 && (
                    <Paso2Factores valores={form.factores} onChange={(v) => setForm({ ...form, factores: v })} />
                )}
                {paso === 2 && (
                    <Paso3Comentario valor={form.comentario_libre} onChange={(v) => setForm({ ...form, comentario_libre: v })} />
                )}
            </div>

            {error && (
                <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 8, padding: '10px 14px', marginBottom: 16 }}>
                    <p style={{ margin: 0, fontSize: 13, color: '#EF4444' }}>⚠ {error}</p>
                </div>
            )}

            {/* Navegación */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <button onClick={() => setPaso(paso - 1)} disabled={paso === 0} style={{
                    padding: '10px 20px', background: 'none', border: '1.5px solid #E2E8F0',
                    borderRadius: 8, fontSize: 14, fontWeight: 500, color: '#64748B',
                    cursor: paso === 0 ? 'not-allowed' : 'pointer', opacity: paso === 0 ? 0.4 : 1
                }}>
                    ← Anterior
                </button>

                <button onClick={handleSiguiente} disabled={!puedeAvanzar() || enviando} style={{
                    padding: '10px 28px',
                    background: puedeAvanzar() && !enviando ? '#1E293B' : '#CBD5E1',
                    color: '#fff', border: 'none', borderRadius: 8, fontSize: 14,
                    fontWeight: 600, cursor: puedeAvanzar() && !enviando ? 'pointer' : 'not-allowed'
                }}>
                    {enviando ? 'Enviando...' : paso === 2 ? 'Registrar check-in ✓' : 'Siguiente →'}
                </button>
            </div>
        </div>
    );
}

export default CheckinWizard;
