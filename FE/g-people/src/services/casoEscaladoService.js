import { BASE_URL, getToken } from './api';

export async function getCasos(params = {}) {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${BASE_URL}/casos-escalados?${query}`, {
        headers: { Authorization: `Bearer ${getToken()}` }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.mensaje);
    return data;
}

export async function getResumen(empresa_id) {
    const query = empresa_id ? `?empresa_id=${empresa_id}` : '';
    const res = await fetch(`${BASE_URL}/casos-escalados/resumen${query}`, {
        headers: { Authorization: `Bearer ${getToken()}` }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.mensaje);
    return data;
}

export async function getCaso(id) {
    const res = await fetch(`${BASE_URL}/casos-escalados/${id}`, {
        headers: { Authorization: `Bearer ${getToken()}` }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.mensaje);
    return data;
}

export async function actualizarEstado(id, estado) {
    const res = await fetch(`${BASE_URL}/casos-escalados/${id}/estado`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
        body: JSON.stringify({ estado })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.mensaje);
    return data;
}
