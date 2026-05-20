const { Empresa, Departamento, Usuario } = require('../models');

// GET /empresas  (super_admin: todas | admin_empresa: solo la suya)
const listar = async (req, res) => {
    try {
        if (req.usuario.rol === 'super_admin') {
            const empresas = await Empresa.findAll({
                include: [{ model: Departamento, as: 'departamentos', attributes: ['id', 'nombre', 'activo'] }],
                order: [['nombre', 'ASC']]
            });
            return res.json(empresas);
        }

        const empresa = await Empresa.findByPk(req.usuario.empresa_id, {
            include: [{ model: Departamento, as: 'departamentos', attributes: ['id', 'nombre', 'activo'] }]
        });

        if (!empresa)
            return res.status(404).json({ mensaje: 'Empresa no encontrada' });

        res.json(empresa);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

// GET /empresas/:id  (super_admin)
const obtener = async (req, res) => {
    try {
        const empresa = await Empresa.findByPk(req.params.id, {
            include: [
                { model: Departamento, as: 'departamentos', attributes: ['id', 'nombre', 'activo'] }
            ]
        });

        if (!empresa)
            return res.status(404).json({ mensaje: 'Empresa no encontrada' });

        res.json(empresa);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

// POST /empresas  (super_admin)
const crear = async (req, res) => {
    try {
        const { nombre, logo_url } = req.body;

        if (!nombre)
            return res.status(400).json({ mensaje: 'El nombre es requerido' });

        const empresa = await Empresa.create({ nombre, logo_url });
        res.status(201).json(empresa);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

// PUT /empresas/:id  (super_admin)
const actualizar = async (req, res) => {
    try {
        const empresa = await Empresa.findByPk(req.params.id);
        if (!empresa)
            return res.status(404).json({ mensaje: 'Empresa no encontrada' });

        const { nombre, logo_url, activa } = req.body;
        await empresa.update({ nombre, logo_url, activa });

        res.json(empresa);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

// DELETE /empresas/:id  (super_admin)
const eliminar = async (req, res) => {
    try {
        const empresa = await Empresa.findByPk(req.params.id);
        if (!empresa)
            return res.status(404).json({ mensaje: 'Empresa no encontrada' });

        await empresa.update({ activa: false });
        res.json({ mensaje: 'Empresa desactivada correctamente' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

module.exports = { listar, obtener, crear, actualizar, eliminar };
