const { CasoEscalado, Usuario, Empresa, Departamento } = require('../models');

// GET /casos-escalados
const listar = async (req, res) => {
    try {
        const { estado, tipo } = req.query;

        const where = {};

        if (req.usuario.rol !== 'super_admin')
            where.empresa_id = req.usuario.empresa_id;
        else if (req.query.empresa_id)
            where.empresa_id = req.query.empresa_id;

        if (estado) where.estado = estado;
        if (tipo) where.tipo = tipo;

        const casos = await CasoEscalado.findAll({
            where,
            include: [
                { model: Empresa, as: 'empresa', attributes: ['id', 'nombre'] },
                { model: Usuario, as: 'admin_atiende', attributes: ['id', 'nombre', 'email'] }
            ],
            order: [['createdAt', 'DESC']]
        });

        res.json(casos);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

// GET /casos-escalados/:id
const obtener = async (req, res) => {
    try {
        const caso = await CasoEscalado.findByPk(req.params.id, {
            include: [
                { model: Empresa, as: 'empresa', attributes: ['id', 'nombre'] },
                { model: Usuario, as: 'admin_atiende', attributes: ['id', 'nombre', 'email'] }
            ]
        });

        if (!caso)
            return res.status(404).json({ mensaje: 'Caso no encontrado' });

        if (req.usuario.rol === 'admin_empresa' && caso.empresa_id !== req.usuario.empresa_id)
            return res.status(403).json({ mensaje: 'Acceso denegado' });

        res.json(caso);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

// PUT /casos-escalados/:id/estado  (actualiza estado del caso)
const actualizarEstado = async (req, res) => {
    try {
        const caso = await CasoEscalado.findByPk(req.params.id);
        if (!caso)
            return res.status(404).json({ mensaje: 'Caso no encontrado' });

        if (req.usuario.rol === 'admin_empresa' && caso.empresa_id !== req.usuario.empresa_id)
            return res.status(403).json({ mensaje: 'Acceso denegado' });

        const { estado } = req.body;
        const estadosValidos = ['pendiente', 'atendido', 'cerrado'];

        if (!estadosValidos.includes(estado))
            return res.status(400).json({ mensaje: `Estado inválido. Valores permitidos: ${estadosValidos.join(', ')}` });

        const cambios = { estado };
        if (estado === 'atendido' || estado === 'cerrado')
            cambios.atendido_por = req.usuario.id;

        await caso.update(cambios);
        res.json(caso);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

// GET /casos-escalados/resumen  (contadores por estado para el dashboard)
const resumen = async (req, res) => {
    try {
        const empresa_id = req.usuario.rol === 'super_admin'
            ? req.query.empresa_id
            : req.usuario.empresa_id;

        const where = empresa_id ? { empresa_id } : {};

        const [pendientes, atendidos, cerrados] = await Promise.all([
            CasoEscalado.count({ where: { ...where, estado: 'pendiente' } }),
            CasoEscalado.count({ where: { ...where, estado: 'atendido' } }),
            CasoEscalado.count({ where: { ...where, estado: 'cerrado' } })
        ]);

        res.json({ pendientes, atendidos, cerrados, total: pendientes + atendidos + cerrados });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

module.exports = { listar, obtener, actualizarEstado, resumen };
