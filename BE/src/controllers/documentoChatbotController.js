const path = require('path');
const fs = require('fs');
const pdfParse = require('pdf-parse');
const { DocumentoChatbot } = require('../models');
const { generarEmbedding } = require('../services/geminiService');

// GET /documentos-chatbot
const listar = async (req, res) => {
    try {
        const where = {};

        if (req.usuario.rol === 'super_admin') {
            // Ve todos: base compartida + documentos de empresa específica si se filtra
            if (req.query.empresa_id) where.empresa_id = req.query.empresa_id;
        } else {
            // admin_empresa ve su propia empresa + la base compartida
            where[require('sequelize').Op ? 'empresa_id' : '$or'] = req.usuario.empresa_id;
        }

        // Para admin_empresa: documentos de su empresa O base compartida
        const { Op } = require('sequelize');
        const filtro = req.usuario.rol === 'super_admin'
            ? where
            : { [Op.or]: [{ empresa_id: req.usuario.empresa_id }, { es_base_compartida: true }] };

        const documentos = await DocumentoChatbot.findAll({
            where: filtro,
            attributes: { exclude: ['texto_extraido', 'embedding'] },
            order: [['createdAt', 'DESC']]
        });

        res.json(documentos);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

// POST /documentos-chatbot  (sube y procesa un PDF)
const subir = async (req, res) => {
    try {
        if (!req.file)
            return res.status(400).json({ mensaje: 'No se recibió ningún archivo' });

        const empresa_id = req.usuario.rol === 'super_admin'
            ? req.body.empresa_id || null
            : req.usuario.empresa_id;

        const es_base_compartida = req.usuario.rol === 'super_admin' && !req.body.empresa_id;

        // Extrae texto del PDF
        const buffer = fs.readFileSync(req.file.path);
        const pdfData = await pdfParse(buffer);
        const texto_extraido = pdfData.text;

        // Genera embedding con Gemini
        const embedding = await generarEmbedding(texto_extraido);

        const documento = await DocumentoChatbot.create({
            empresa_id,
            subido_por: req.usuario.id,
            nombre: req.body.nombre || req.file.originalname,
            archivo_url: req.file.path,
            texto_extraido,
            embedding,
            es_base_compartida,
            activo: true
        });

        const { texto_extraido: _, embedding: __, ...datos } = documento.toJSON();
        res.status(201).json(datos);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error procesando el documento', error: error.message });
    }
};

// PUT /documentos-chatbot/:id/toggle  (activa o desactiva un documento)
const toggleActivo = async (req, res) => {
    try {
        const documento = await DocumentoChatbot.findByPk(req.params.id);
        if (!documento)
            return res.status(404).json({ mensaje: 'Documento no encontrado' });

        if (req.usuario.rol === 'admin_empresa' && documento.empresa_id !== req.usuario.empresa_id)
            return res.status(403).json({ mensaje: 'Acceso denegado' });

        await documento.update({ activo: !documento.activo });
        res.json({ mensaje: `Documento ${documento.activo ? 'activado' : 'desactivado'}`, activo: documento.activo });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

// DELETE /documentos-chatbot/:id
const eliminar = async (req, res) => {
    try {
        const documento = await DocumentoChatbot.findByPk(req.params.id);
        if (!documento)
            return res.status(404).json({ mensaje: 'Documento no encontrado' });

        if (req.usuario.rol === 'admin_empresa' && documento.empresa_id !== req.usuario.empresa_id)
            return res.status(403).json({ mensaje: 'Acceso denegado' });

        // Elimina el archivo físico si existe
        if (fs.existsSync(documento.archivo_url)) {
            fs.unlinkSync(documento.archivo_url);
        }

        await documento.destroy();
        res.json({ mensaje: 'Documento eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

module.exports = { listar, subir, toggleActivo, eliminar };
