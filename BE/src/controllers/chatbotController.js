const { Op } = require('sequelize');
const { ConversacionChatbot, DocumentoChatbot, CasoEscalado } = require('../models');
const { generarEmbedding, generarRespuestaRAG, analizarTexto } = require('../services/geminiService');

const UMBRAL_SIMILITUD = 0.75;
const MAX_DOCS_CONTEXTO = 3;

// POST /chatbot/mensaje
const enviarMensaje = async (req, res) => {
    try {
        const { pregunta } = req.body;

        if (!pregunta || pregunta.trim().length === 0)
            return res.status(400).json({ mensaje: 'La pregunta no puede estar vacía' });

        const empresa_id = req.usuario.empresa_id;

        // Obtiene documentos activos: base compartida + documentos de la empresa
        const documentos = await DocumentoChatbot.findAll({
            where: {
                activo: true,
                [Op.or]: [
                    { es_base_compartida: true },
                    ...(empresa_id ? [{ empresa_id }] : [])
                ]
            },
            attributes: ['id', 'nombre', 'texto_extraido', 'embedding']
        });

        if (documentos.length === 0) {
            const conversacion = await ConversacionChatbot.create({
                usuario_id: req.usuario.id,
                pregunta,
                respuesta: null,
                escalado: true
            });

            const caso = await escalarCaso(empresa_id, req.usuario.id, pregunta, 'Sin documentos disponibles en el sistema.');
            await conversacion.update({ escalado: true, caso_escalado_id: caso.id });

            return res.json({
                respuesta: 'No hay documentos disponibles. Tu consulta fue escalada al equipo de RH.',
                escalado: true,
                documentos_fuente: []
            });
        }

        // Genera embedding de la pregunta y busca documentos relevantes
        const embeddingPregunta = await generarEmbedding(pregunta);
        const docsRelevantes = buscarDocumentosRelevantes(documentos, embeddingPregunta);

        if (docsRelevantes.length === 0) {
            const conversacion = await ConversacionChatbot.create({
                usuario_id: req.usuario.id,
                pregunta,
                respuesta: null,
                escalado: true
            });

            const caso = await escalarCaso(empresa_id, req.usuario.id, pregunta, 'No se encontró información en los documentos disponibles.');
            await conversacion.update({ escalado: true, caso_escalado_id: caso.id });

            return res.json({
                respuesta: 'No encontré información sobre esto en los documentos de la empresa. Tu consulta fue escalada al equipo de RH.',
                escalado: true,
                documentos_fuente: []
            });
        }

        // Genera respuesta RAG con Gemini
        const contexto = docsRelevantes.map(d => d.texto_extraido).join('\n\n---\n\n');
        const respuesta = await generarRespuestaRAG(pregunta, contexto);

        const documentos_fuente = docsRelevantes.map(d => ({
            documento_id: d.id,
            nombre: d.nombre
        }));

        await ConversacionChatbot.create({
            usuario_id: req.usuario.id,
            pregunta,
            respuesta,
            documentos_fuente,
            escalado: false
        });

        res.json({ respuesta, escalado: false, documentos_fuente });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

// GET /chatbot/historial
const historial = async (req, res) => {
    try {
        const conversaciones = await ConversacionChatbot.findAll({
            where: { usuario_id: req.usuario.id },
            attributes: ['id', 'pregunta', 'respuesta', 'documentos_fuente', 'escalado', 'createdAt'],
            order: [['createdAt', 'DESC']],
            limit: 50
        });

        res.json(conversaciones);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

// GET /chatbot/preguntas-sin-respuesta  (admin_empresa y super_admin)
const preguntasSinRespuesta = async (req, res) => {
    try {
        const empresa_id = req.usuario.rol === 'super_admin'
            ? req.query.empresa_id
            : req.usuario.empresa_id;

        const where = { escalado: true };

        if (empresa_id) {
            // Filtra conversaciones de usuarios de la empresa
            const { Op, literal } = require('sequelize');
            const { Usuario } = require('../models');
            const usuariosEmpresa = await Usuario.findAll({
                where: { empresa_id },
                attributes: ['id']
            });
            where.usuario_id = { [Op.in]: usuariosEmpresa.map(u => u.id) };
        }

        const conversaciones = await ConversacionChatbot.findAll({
            where,
            attributes: ['id', 'pregunta', 'createdAt'],
            order: [['createdAt', 'DESC']],
            limit: 100
        });

        // Agrupa preguntas similares para mostrar las más frecuentes
        const agrupadas = agruparPreguntasFrecuentes(conversaciones);

        res.json(agrupadas);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

// ── Funciones auxiliares ──────────────────────────────────────────────────────

const similitudCoseno = (vecA, vecB) => {
    if (!vecA || !vecB || vecA.length !== vecB.length) return 0;
    const dotProduct = vecA.reduce((sum, a, i) => sum + a * vecB[i], 0);
    const magA = Math.sqrt(vecA.reduce((sum, a) => sum + a * a, 0));
    const magB = Math.sqrt(vecB.reduce((sum, b) => sum + b * b, 0));
    return magA && magB ? dotProduct / (magA * magB) : 0;
};

const buscarDocumentosRelevantes = (documentos, embeddingPregunta) => {
    return documentos
        .map(doc => ({
            ...doc.toJSON(),
            similitud: similitudCoseno(embeddingPregunta, doc.embedding)
        }))
        .filter(doc => doc.similitud >= UMBRAL_SIMILITUD)
        .sort((a, b) => b.similitud - a.similitud)
        .slice(0, MAX_DOCS_CONTEXTO);
};

const escalarCaso = async (empresa_id, usuario_id, pregunta, motivo) => {
    return CasoEscalado.create({
        empresa_id,
        tipo: 'chatbot',
        descripcion: `Consulta sin respuesta: "${pregunta.substring(0, 200)}"`,
        estado: 'pendiente',
        contexto: { usuario_id, motivo, pregunta_completa: pregunta }
    });
};

const agruparPreguntasFrecuentes = (conversaciones) => {
    const conteo = {};
    conversaciones.forEach(c => {
        const clave = c.pregunta.toLowerCase().trim();
        if (!conteo[clave]) conteo[clave] = { pregunta: c.pregunta, cantidad: 0, ultima_vez: c.createdAt };
        conteo[clave].cantidad++;
    });
    return Object.values(conteo).sort((a, b) => b.cantidad - a.cantidad);
};

module.exports = { enviarMensaje, historial, preguntasSinRespuesta };
