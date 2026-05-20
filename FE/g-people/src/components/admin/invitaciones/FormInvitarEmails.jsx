import { useState } from 'react';
import { invitarEmails } from '../../../services/invitacionService';
import { getUsuarioLocal } from '../../../services/authService';

function FormInvitarEmails({ onEnviado }) {
    const [texto, setTexto] = useState('');
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState('');
    const [exito, setExito] = useState('');
    const usuario = getUsuarioLocal();

    const parsearEmails = (raw) =>
        raw.split(/[\n,;]/).map(e => e.trim()).filter(e => e.length > 0);

    const validarEmails = (lista) =>
        lista.every(e => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setExito('');

        if (!texto.trim()) { setError('Ingresá al menos un correo electrónico'); return; }

        const emails = parsearEmails(texto);
        if (emails.length === 0) { setError('No se encontraron correos válidos'); return; }
        if (!validarEmails(emails)) { setError('Uno o más correos no tienen formato válido'); return; }

        setCargando(true);
        try {
            await invitarEmails(emails, usuario?.empresa_id);
            setExito(`Invitación enviada a ${emails.length} correo${emails.length !== 1 ? 's' : ''}`);
            setTexto('');
            if (onEnviado) onEnviado();
        } catch (e) {
            setError(e.message || 'Error al enviar las invitaciones');
        } finally {
            setCargando(false);
        }
    };

    return (
        <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #E2E8F0', padding: 24 }}>
            <div style={{ marginBottom: 16 }}>
                <h3 style={{ margin: '0 0 4px', fontSize: 15, fontWeight: 700, color: '#1E293B' }}>
                    Invitar por Correo Electrónico
                </h3>
                <p style={{ margin: 0, fontSize: 12, color: '#94A3B8' }}>
                    Ingresá uno o varios correos separados por coma, punto y coma o línea nueva.
                </p>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <textarea
                    value={texto}
                    onChange={e => { setTexto(e.target.value); setError(''); setExito(''); }}
                    placeholder={'correo1@empresa.com\ncorreo2@empresa.com\ncorreo3@empresa.com'}
                    rows={5}
                    style={{
                        width: '100%', padding: '12px 14px', border: '1.5px solid #E2E8F0',
                        borderRadius: 8, fontSize: 13, outline: 'none', color: '#1E293B',
                        resize: 'vertical', fontFamily: 'inherit', boxSizing: 'border-box',
                        lineHeight: 1.6
                    }}
                />

                {texto.trim() && (
                    <p style={{ margin: 0, fontSize: 12, color: '#64748B' }}>
                        {parsearEmails(texto).length} correo{parsearEmails(texto).length !== 1 ? 's' : ''} detectado{parsearEmails(texto).length !== 1 ? 's' : ''}
                    </p>
                )}

                {error && (
                    <p style={{ margin: 0, fontSize: 13, color: '#EF4444', background: '#FEF2F2', padding: '10px 14px', borderRadius: 8 }}>
                        {error}
                    </p>
                )}

                {exito && (
                    <p style={{ margin: 0, fontSize: 13, color: '#16A34A', background: '#F0FDF4', padding: '10px 14px', borderRadius: 8 }}>
                        ✓ {exito}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={cargando}
                    style={{
                        padding: '11px', background: '#1E293B', color: '#fff', border: 'none',
                        borderRadius: 8, fontSize: 13, fontWeight: 700,
                        cursor: cargando ? 'not-allowed' : 'pointer', opacity: cargando ? 0.7 : 1
                    }}>
                    {cargando ? 'Enviando...' : 'Enviar Invitaciones'}
                </button>
            </form>
        </div>
    );
}

export default FormInvitarEmails;
