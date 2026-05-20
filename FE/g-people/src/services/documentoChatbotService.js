import { BASE_URL, getToken } from './api';

export async function getDocumentos(empresa_id) {
    const query = empresa_id ? `?empresa_id=${empresa_id}` : '';
    const res = await fetch(`${BASE_URL}/documentos-chatbot${query}`, {
        headers: { Authorization: `Bearer ${getToken()}` }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.mensaje);
    return data;
}

export async function subirDocumento(archivo, nombre, empresa_id) {
    const formData = new FormData();
    formData.append('pdf', archivo);
    if (nombre) formData.append('nombre', nombre);
    if (empresa_id) formData.append('empresa_id', empresa_id);

    const res = await fetch(`${BASE_URL}/documentos-chatbot`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${getToken()}` },
        body: formData
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.mensaje);
    return data;
}

export async function toggleDocumento(id) {
    const res = await fetch(`${BASE_URL}/documentos-chatbot/${id}/toggle`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${getToken()}` }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.mensaje);
    return data;
}

export async function eliminarDocumento(id) {
    const res = await fetch(`${BASE_URL}/documentos-chatbot/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${getToken()}` }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.mensaje);
    return data;
}
