import { BASE_URL, getToken } from './api';

export async function enviarMensaje(pregunta) {
    const res = await fetch(`${BASE_URL}/chatbot/mensaje`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
        body: JSON.stringify({ pregunta })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.mensaje);
    return data;
}

export async function getHistorial() {
    const res = await fetch(`${BASE_URL}/chatbot/historial`, {
        headers: { Authorization: `Bearer ${getToken()}` }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.mensaje);
    return data;
}

export async function getPreguntasSinRespuesta(empresa_id) {
    const query = empresa_id ? `?empresa_id=${empresa_id}` : '';
    const res = await fetch(`${BASE_URL}/chatbot/sin-respuesta${query}`, {
        headers: { Authorization: `Bearer ${getToken()}` }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.mensaje);
    return data;
}
