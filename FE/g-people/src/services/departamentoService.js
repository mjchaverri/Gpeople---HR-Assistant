import { BASE_URL, getToken } from './api';

export async function getDepartamentos(empresa_id) {
    const query = empresa_id ? `?empresa_id=${empresa_id}` : '';
    const res = await fetch(`${BASE_URL}/departamentos${query}`, {
        headers: { Authorization: `Bearer ${getToken()}` }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.mensaje);
    return data;
}

export async function getDepartamento(id) {
    const res = await fetch(`${BASE_URL}/departamentos/${id}`, {
        headers: { Authorization: `Bearer ${getToken()}` }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.mensaje);
    return data;
}

export async function crearDepartamento(datos) {
    const res = await fetch(`${BASE_URL}/departamentos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
        body: JSON.stringify(datos)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.mensaje);
    return data;
}

export async function actualizarDepartamento(id, datos) {
    const res = await fetch(`${BASE_URL}/departamentos/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
        body: JSON.stringify(datos)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.mensaje);
    return data;
}

export async function eliminarDepartamento(id) {
    const res = await fetch(`${BASE_URL}/departamentos/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${getToken()}` }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.mensaje);
    return data;
}
