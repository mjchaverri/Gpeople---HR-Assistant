import { BASE_URL, getToken } from './api';

export async function getUsuarios() {
    const res = await fetch(`${BASE_URL}/usuarios`, {
        headers: { Authorization: `Bearer ${getToken()}` }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.mensaje);
    return data;
}

export async function getUsuario(id) {
    const res = await fetch(`${BASE_URL}/usuarios/${id}`, {
        headers: { Authorization: `Bearer ${getToken()}` }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.mensaje);
    return data;
}

export async function crearUsuario(datos) {
    const res = await fetch(`${BASE_URL}/usuarios`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
        body: JSON.stringify(datos)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.mensaje);
    return data;
}

export async function actualizarUsuario(id, datos) {
    const res = await fetch(`${BASE_URL}/usuarios/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
        body: JSON.stringify(datos)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.mensaje);
    return data;
}

export async function eliminarUsuario(id) {
    const res = await fetch(`${BASE_URL}/usuarios/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${getToken()}` }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.mensaje);
    return data;
}
