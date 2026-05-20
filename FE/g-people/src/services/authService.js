import { BASE_URL } from './api';

export async function login(email, password) {
    const res = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.mensaje);
    localStorage.setItem('token', data.token);
    localStorage.setItem('usuario', JSON.stringify(data.usuario));
    return data;
}

export async function registro(datos) {
    const res = await fetch(`${BASE_URL}/auth/registro`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.mensaje);
    localStorage.setItem('token', data.token);
    localStorage.setItem('usuario', JSON.stringify(data.usuario));
    return data;
}

export async function validarInvitacion(token) {
    const res = await fetch(`${BASE_URL}/auth/validar-invitacion/${token}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.mensaje);
    return data;
}

export async function getPerfil() {
    const res = await fetch(`${BASE_URL}/auth/me`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.mensaje);
    return data;
}

export function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
}

export function getUsuarioLocal() {
    const raw = localStorage.getItem('usuario');
    return raw ? JSON.parse(raw) : null;
}

export function estaAutenticado() {
    return !!localStorage.getItem('token');
}
