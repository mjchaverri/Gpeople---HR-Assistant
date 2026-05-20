import { BASE_URL, getToken } from './api';

export async function registrarCheckin(datos) {
    const res = await fetch(`${BASE_URL}/registros-emocionales`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
        body: JSON.stringify(datos)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.mensaje);
    return data;
}

export async function getHistorial(departamento_id) {
    const res = await fetch(`${BASE_URL}/registros-emocionales/historial?departamento_id=${departamento_id}`, {
        headers: { Authorization: `Bearer ${getToken()}` }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.mensaje);
    return data;
}

export async function getDashboard(params = {}) {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${BASE_URL}/registros-emocionales/dashboard?${query}`, {
        headers: { Authorization: `Bearer ${getToken()}` }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.mensaje);
    return data;
}

export async function getSemaforoDepartamentos(empresa_id) {
    const query = empresa_id ? `?empresa_id=${empresa_id}` : '';
    const res = await fetch(`${BASE_URL}/registros-emocionales/semaforo${query}`, {
        headers: { Authorization: `Bearer ${getToken()}` }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.mensaje);
    return data;
}
