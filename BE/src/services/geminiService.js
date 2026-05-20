const axios = require('axios');

const API_KEY = process.env.AI_API_KEY;
const BASE_URL = 'https://generativelanguage.googleapis.com/v1beta';

// Genera un vector de embeddings para un texto dado
const generarEmbedding = async (texto) => {
    const response = await axios.post(
        `${BASE_URL}/models/text-embedding-004:embedContent?key=${API_KEY}`,
        {
            model: 'models/text-embedding-004',
            content: { parts: [{ text: texto.substring(0, 8000) }] }
        }
    );
    return response.data.embedding.values;
};

// Genera una respuesta RAG usando el contexto de documentos encontrados
const generarRespuestaRAG = async (pregunta, contexto) => {
    const prompt = `Eres un asistente de Recursos Humanos de Garnier & Garnier.
Responde ÚNICAMENTE con base en la siguiente documentación interna de la empresa.
Si la respuesta no está en los documentos, indícalo claramente.
Sé conciso, profesional y cita la sección relevante cuando sea posible.

DOCUMENTACIÓN:
${contexto}

PREGUNTA DEL COLABORADOR:
${pregunta}

RESPUESTA:`;

    const response = await axios.post(
        `${BASE_URL}/models/gemini-1.5-flash:generateContent?key=${API_KEY}`,
        {
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.2, maxOutputTokens: 1024 }
        }
    );

    return response.data.candidates[0].content.parts[0].text;
};

// Analiza texto libre para detectar temas y sentimientos (PulseWork)
const analizarTexto = async (texto) => {
    const prompt = `Analiza el siguiente comentario de un colaborador sobre su estado laboral.
Identifica: temas principales, sentimiento general (positivo/neutro/negativo) y palabras clave relevantes para RH.
Responde en formato JSON con las claves: temas (array), sentimiento (string), palabras_clave (array), resumen (string, max 100 chars).

COMENTARIO:
${texto}`;

    const response = await axios.post(
        `${BASE_URL}/models/gemini-1.5-flash:generateContent?key=${API_KEY}`,
        {
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.1, maxOutputTokens: 512 }
        }
    );

    try {
        const raw = response.data.candidates[0].content.parts[0].text;
        const jsonStr = raw.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
        return JSON.parse(jsonStr);
    } catch {
        return { temas: [], sentimiento: 'neutro', palabras_clave: [], resumen: texto.substring(0, 100) };
    }
};

module.exports = { generarEmbedding, generarRespuestaRAG, analizarTexto };
