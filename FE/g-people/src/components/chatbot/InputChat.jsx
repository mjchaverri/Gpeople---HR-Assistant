import { useState, useRef } from 'react';

function InputChat({ onEnviar, deshabilitado }) {
    const [texto, setTexto] = useState('');
    const textareaRef = useRef(null);

    const handleEnviar = () => {
        const trimmed = texto.trim();
        if (!trimmed || deshabilitado) return;
        onEnviar(trimmed);
        setTexto('');
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleEnviar();
        }
    };

    const handleChange = (e) => {
        setTexto(e.target.value);
        const el = textareaRef.current;
        if (el) {
            el.style.height = 'auto';
            el.style.height = `${Math.min(el.scrollHeight, 140)}px`;
        }
    };

    const puedeEnviar = texto.trim().length > 0 && !deshabilitado;

    return (
        <div style={{
            display: 'flex', gap: 10, alignItems: 'flex-end',
            padding: '14px 20px', borderTop: '1px solid #E2E8F0',
            background: '#fff'
        }}>
            <textarea
                ref={textareaRef}
                value={texto}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                placeholder="Escribí tu consulta... (Enter para enviar, Shift+Enter para nueva línea)"
                disabled={deshabilitado}
                rows={1}
                style={{
                    flex: 1, padding: '10px 14px', border: '1.5px solid #E2E8F0',
                    borderRadius: 10, fontSize: 14, outline: 'none', resize: 'none',
                    fontFamily: 'inherit', lineHeight: 1.5, color: '#1E293B',
                    background: deshabilitado ? '#F8FAFC' : '#fff',
                    transition: 'border-color 0.2s', overflow: 'hidden'
                }}
                onFocus={e => e.target.style.borderColor = '#1E293B'}
                onBlur={e => e.target.style.borderColor = '#E2E8F0'}
            />
            <button
                onClick={handleEnviar}
                disabled={!puedeEnviar}
                style={{
                    width: 42, height: 42, borderRadius: 10, border: 'none',
                    background: puedeEnviar ? '#1E293B' : '#E2E8F0',
                    color: puedeEnviar ? '#fff' : '#94A3B8',
                    cursor: puedeEnviar ? 'pointer' : 'not-allowed',
                    fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.2s', flexShrink: 0
                }}>
                ↑
            </button>
        </div>
    );
}

export default InputChat;
