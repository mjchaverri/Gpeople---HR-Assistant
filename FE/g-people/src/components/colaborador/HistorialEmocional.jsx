import { useState, useEffect } from 'react';
import { getHistorial } from '../../services/registroEmocionalService';
import { getUsuarioLocal } from '../../services/authService';
import RecomendacionCard from './RecomendacionCard';

const ESTADOS_LABEL = {
    muy_bien:    { label: 'Muy bien',      emoji: '😄', color: '#22C55E' },
    bien:        { label: 'Bien',          emoji: '🙂', color: '#84CC16' },
    neutral:     { label: 'Neutral',       emoji: '😐', color: '#F59E0B' },
    estresado:   { label: 'Estresado/a',   emoji: '😟', color: '#F97316' },
    desmotivado: { label: 'Desmotivado/a', emoji: '😞', color: '#EF4444' },
};

const RECOMENDACIONES = {
    muy_bien:    [
        { categoria: 'PRODUCTIVIDAD', tiempo: '5 min', titulo: 'Aprovecha tu energía', descripcion: 'Es un buen momento para abordar las tareas más desafiantes del día.' },
        { categoria: 'BIENESTAR',     tiempo: 'Hoy',   titulo: 'Comparte tu positividad', descripcion: 'Un mensaje de apoyo a un colega puede multiplicar el buen clima del equipo.' },
    ],
    bien:        [
        { categoria: 'MINDFULNESS',  tiempo: '5 min', titulo: 'Respiración Guiada', descripcion: 'Ideal para mantener el balance y la calma durante el resto del día.' },
        { categoria: 'BIENESTAR',    tiempo: 'Lectura', titulo: 'Hábitos de bienestar', descripcion: 'Pequeños hábitos diarios generan grandes cambios en tu bienestar general.' },
    ],
    neutral:     [
        { categoria: 'MINDFULNESS',  tiempo: '5 min', titulo: 'Respiración Guiada', descripcion: 'Ideal para reconectar con vos mismo antes de continuar.' },
        { categoria: 'ERGONOMÍA',    tiempo: 'Lectura', titulo: 'Optimiza tu espacio', descripcion: 'Un buen entorno de trabajo puede impactar positivamente tu estado de ánimo.' },
    ],
    estresado:   [
        { categoria: 'MINDFULNESS',  tiempo: '3 min', titulo: 'Pausa activa', descripcion: 'Levantate, estirá y tomá agua. Tu cuerpo y mente lo necesitan.' },
        { categoria: 'BIENESTAR',    tiempo: '5 min', titulo: 'Técnica 5-4-3-2-1', descripcion: 'Nombra 5 cosas que ves, 4 que tocás... reduce la ansiedad de forma inmediata.' },
    ],
    desmotivado: [
        { categoria: 'BIENESTAR',    tiempo: '5 min', titulo: 'Reconecta con tu propósito', descripcion: 'Recordá por qué elegiste este trabajo y qué te da satisfacción en él.' },
        { categoria: 'MINDFULNESS',  tiempo: '10 min', titulo: 'Escucha activa contigo mismo', descripcion: 'Identificar la fuente de la desmotivación es el primer paso para superarla.' },
    ],
};

function HistorialEmocional() {
    const [historial, setHistorial] = useState([]);
    const [cargando, setCargando] = useState(true);
    const usuario = getUsuarioLocal();

    useEffect(() => {
        if (!usuario?.departamento_id) {
            setCargando(false);
            return;
        }
        getHistorial(usuario.departamento_id)
            .then(setHistorial)
            .catch(() => setHistorial([]))
            .finally(() => setCargando(false));
    }, []);

    const ultimoEstado = historial[0]?.estado_emocional;
    const recomendaciones = RECOMENDACIONES[ultimoEstado] || RECOMENDACIONES.neutral;

    if (cargando) {
        return <p style={{ color: '#94A3B8', fontSize: 14 }}>Cargando historial...</p>;
    }

    return (
        <div style={{ marginTop: 40 }}>

            {/* Recomendaciones */}
            {ultimoEstado && (
                <div style={{ marginBottom: 36 }}>
                    <h3 style={{ fontSize: 16, fontWeight: 700, color: '#1E293B', margin: '0 0 4px' }}>
                        Recomendaciones para ti
                    </h3>
                    <p style={{ fontSize: 13, color: '#94A3B8', margin: '0 0 16px' }}>
                        Basadas en cómo te sentiste hoy
                    </p>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
                        {recomendaciones.map((r, i) => (
                            <RecomendacionCard key={i} {...r} />
                        ))}
                    </div>
                </div>
            )}

            {/* Historial reciente */}
            <div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: '#1E293B', margin: '0 0 16px' }}>
                    Historial del equipo
                </h3>

                {historial.length === 0 ? (
                    <div style={{
                        background: '#F8FAFC', borderRadius: 12, padding: 32,
                        textAlign: 'center', border: '1.5px dashed #E2E8F0'
                    }}>
                        <p style={{ color: '#94A3B8', fontSize: 14, margin: 0 }}>
                            Aún no hay registros suficientes del equipo para mostrar estadísticas.
                        </p>
                    </div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {historial.slice(0, 7).map((r, i) => {
                            const estado = ESTADOS_LABEL[r.estado_emocional];
                            return (
                                <div key={i} style={{
                                    display: 'flex', alignItems: 'center', gap: 16,
                                    padding: '12px 16px', background: '#fff',
                                    borderRadius: 10, border: '1px solid #F1F5F9'
                                }}>
                                    <span style={{ fontSize: 22 }}>{estado?.emoji}</span>
                                    <div style={{ flex: 1 }}>
                                        <span style={{ fontSize: 14, fontWeight: 600, color: estado?.color }}>
                                            {estado?.label}
                                        </span>
                                    </div>
                                    <span style={{ fontSize: 12, color: '#94A3B8' }}>
                                        {new Date(r.fecha).toLocaleDateString('es-CR', { weekday: 'short', day: 'numeric', month: 'short' })}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}

export default HistorialEmocional;
