const { Departamento, Empresa } = require('../models');

const getEmpresaId = (req) =>
    req.usuario.rol === 'super_admin' ? req.params.empresa_id || req.body.empresa_id : req.usuario.empresa_id;

// GET /departamentos  (filtra por empresa del usuario)
const listar = async (req, res) => {
    try {
        const empresa_id = getEmpresaId(req);

        const departamentos = await Departamento.findAll({
            where: { empresa_id },
            order: [['nombre', 'ASC']]
        });

        res.json(departamentos);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

// GET /departamentos/:id
const obtener = async (req, res) => {
    try {
        const departamento = await Departamento.findByPk(req.params.id, {
            include: [{ model: Empresa, as: 'empresa', attributes: ['id', 'nombre'] }]
        });

        if (!departamento)
            return res.status(404).json({ mensaje: 'Departamento no encontrado' });

        // admin_empresa solo puede ver departamentos de su empresa
        if (req.usuario.rol === 'admin_empresa' && departamento.empresa_id !== req.usuario.empresa_id)
            return res.status(403).json({ mensaje: 'Acceso denegado' });

        res.json(departamento);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

// POST /departamentos
const crear = async (req, res) => {
    try {
        const { nombre, empresa_id: empresa_id_body } = req.body;

        if (!nombre)
            return res.status(400).json({ mensaje: 'El nombre es requerido' });

        const empresa_id = req.usuario.rol === 'super_admin' ? empresa_id_body : req.usuario.empresa_id;

        if (!empresa_id)
            return res.status(400).json({ mensaje: 'empresa_id es requerido' });

        const departamento = await Departamento.create({ empresa_id, nombre });
        res.status(201).json(departamento);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

// PUT /departamentos/:id
const actualizar = async (req, res) => {
    try {
        const departamento = await Departamento.findByPk(req.params.id);
        if (!departamento)
            return res.status(404).json({ mensaje: 'Departamento no encontrado' });

        if (req.usuario.rol === 'admin_empresa' && departamento.empresa_id !== req.usuario.empresa_id)
            return res.status(403).json({ mensaje: 'Acceso denegado' });

        const { nombre, activo } = req.body;
        await departamento.update({ nombre, activo });

        res.json(departamento);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

// DELETE /departamentos/:id
const eliminar = async (req, res) => {
    try {
        const departamento = await Departamento.findByPk(req.params.id);
        if (!departamento)
            return res.status(404).json({ mensaje: 'Departamento no encontrado' });

        if (req.usuario.rol === 'admin_empresa' && departamento.empresa_id !== req.usuario.empresa_id)
            return res.status(403).json({ mensaje: 'Acceso denegado' });

        await departamento.update({ activo: false });
        res.json({ mensaje: 'Departamento desactivado correctamente' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

module.exports = { listar, obtener, crear, actualizar, eliminar };
