const crypto = require('crypto');
const { Invitacion, Empresa } = require('../models');

const DIAS_EXPIRACION = 7;

const calcularExpiracion = () => {
    const fecha = new Date();
    fecha.setDate(fecha.getDate() + DIAS_EXPIRACION);
    return fecha;
};

// POST /invitaciones/generar-link  (genera link genérico para la empresa)
const generarLink = async (req, res) => {
    try {
        const empresa_id = req.usuario.rol === 'super_admin'
            ? req.body.empresa_id
            : req.usuario.empresa_id;

        if (!empresa_id)
            return res.status(400).json({ mensaje: 'empresa_id es requerido' });

        const empresa = await Empresa.findByPk(empresa_id);
        if (!empresa)
            return res.status(404).json({ mensaje: 'Empresa no encontrada' });

        const token = crypto.randomBytes(32).toString('hex');

        const invitacion = await Invitacion.create({
            empresa_id,
            token,
            email: null,
            expires_at: calcularExpiracion()
        });

        const link = `${process.env.FRONTEND_URL}/registro?token=${token}`;

        res.status(201).json({
            token: invitacion.token,
            link,
            expires_at: invitacion.expires_at
        });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

// POST /invitaciones/invitar-emails  (invita lista de emails específicos)
const invitarEmails = async (req, res) => {
    try {
        const { emails } = req.body;
        const empresa_id = req.usuario.rol === 'super_admin'
            ? req.body.empresa_id
            : req.usuario.empresa_id;

        if (!emails || !Array.isArray(emails) || emails.length === 0)
            return res.status(400).json({ mensaje: 'Se requiere un array de emails' });

        if (!empresa_id)
            return res.status(400).json({ mensaje: 'empresa_id es requerido' });

        const invitaciones = await Promise.all(
            emails.map(async (email) => {
                const token = crypto.randomBytes(32).toString('hex');
                return Invitacion.create({
                    empresa_id,
                    token,
                    email: email.toLowerCase().trim(),
                    expires_at: calcularExpiracion()
                });
            })
        );

        const resultado = invitaciones.map((inv) => ({
            email: inv.email,
            token: inv.token,
            link: `${process.env.FRONTEND_URL}/registro?token=${inv.token}`,
            expires_at: inv.expires_at
        }));

        res.status(201).json(resultado);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

// GET /invitaciones  (lista invitaciones de la empresa)
const listar = async (req, res) => {
    try {
        const empresa_id = req.usuario.rol === 'super_admin'
            ? req.query.empresa_id
            : req.usuario.empresa_id;

        const where = empresa_id ? { empresa_id } : {};

        const invitaciones = await Invitacion.findAll({
            where,
            order: [['createdAt', 'DESC']]
        });

        res.json(invitaciones);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

// DELETE /invitaciones/:id  (revocar invitación)
const revocar = async (req, res) => {
    try {
        const invitacion = await Invitacion.findByPk(req.params.id);
        if (!invitacion)
            return res.status(404).json({ mensaje: 'Invitación no encontrada' });

        if (req.usuario.rol === 'admin_empresa' && invitacion.empresa_id !== req.usuario.empresa_id)
            return res.status(403).json({ mensaje: 'Acceso denegado' });

        await invitacion.update({ usado: true });
        res.json({ mensaje: 'Invitación revocada correctamente' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

module.exports = { generarLink, invitarEmails, listar, revocar };
