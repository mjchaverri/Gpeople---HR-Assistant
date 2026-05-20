const bcrypt = require('bcrypt');
const { Usuario, Empresa, Departamento } = require('../models');

// GET /usuarios  (super_admin: todos | admin_empresa: solo su empresa)
const listar = async (req, res) => {
    try {
        const where = req.usuario.rol === 'super_admin' ? {} : { empresa_id: req.usuario.empresa_id };

        const usuarios = await Usuario.findAll({
            where,
            attributes: { exclude: ['password_hash'] },
            include: [
                { model: Empresa, as: 'empresa', attributes: ['id', 'nombre'] },
                { model: Departamento, as: 'departamento', attributes: ['id', 'nombre'] }
            ],
            order: [['nombre', 'ASC']]
        });

        res.json(usuarios);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

// GET /usuarios/:id
const obtener = async (req, res) => {
    try {
        const usuario = await Usuario.findByPk(req.params.id, {
            attributes: { exclude: ['password_hash'] },
            include: [
                { model: Empresa, as: 'empresa', attributes: ['id', 'nombre'] },
                { model: Departamento, as: 'departamento', attributes: ['id', 'nombre'] }
            ]
        });

        if (!usuario)
            return res.status(404).json({ mensaje: 'Usuario no encontrado' });

        if (req.usuario.rol === 'admin_empresa' && usuario.empresa_id !== req.usuario.empresa_id)
            return res.status(403).json({ mensaje: 'Acceso denegado' });

        // colaborador solo puede ver su propio perfil
        if (req.usuario.rol === 'colaborador' && usuario.id !== req.usuario.id)
            return res.status(403).json({ mensaje: 'Acceso denegado' });

        res.json(usuario);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

// POST /usuarios  (super_admin crea admin_empresa; admin_empresa crea colaboradores)
const crear = async (req, res) => {
    try {
        const { nombre, email, password, rol, empresa_id: empresa_id_body, departamento_id } = req.body;

        if (!nombre || !email || !password || !rol)
            return res.status(400).json({ mensaje: 'nombre, email, password y rol son requeridos' });

        // admin_empresa solo puede crear colaboradores en su empresa
        if (req.usuario.rol === 'admin_empresa') {
            if (rol !== 'colaborador')
                return res.status(403).json({ mensaje: 'Solo puede crear colaboradores' });
        }

        const empresa_id = req.usuario.rol === 'super_admin' ? empresa_id_body : req.usuario.empresa_id;

        const emailExiste = await Usuario.findOne({ where: { email } });
        if (emailExiste)
            return res.status(400).json({ mensaje: 'El email ya está registrado' });

        const password_hash = await bcrypt.hash(password, 10);

        const usuario = await Usuario.create({
            nombre,
            email,
            password_hash,
            rol,
            empresa_id: empresa_id || null,
            departamento_id: departamento_id || null
        });

        const { password_hash: _, ...datos } = usuario.toJSON();
        res.status(201).json(datos);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

// PUT /usuarios/:id
const actualizar = async (req, res) => {
    try {
        const usuario = await Usuario.findByPk(req.params.id);
        if (!usuario)
            return res.status(404).json({ mensaje: 'Usuario no encontrado' });

        if (req.usuario.rol === 'admin_empresa' && usuario.empresa_id !== req.usuario.empresa_id)
            return res.status(403).json({ mensaje: 'Acceso denegado' });

        if (req.usuario.rol === 'colaborador' && usuario.id !== req.usuario.id)
            return res.status(403).json({ mensaje: 'Acceso denegado' });

        const { nombre, departamento_id, activo, password } = req.body;
        const cambios = { nombre, departamento_id, activo };

        if (password) {
            cambios.password_hash = await bcrypt.hash(password, 10);
        }

        await usuario.update(cambios);

        const { password_hash, ...datos } = usuario.toJSON();
        res.json(datos);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

// DELETE /usuarios/:id  (desactiva, no elimina)
const eliminar = async (req, res) => {
    try {
        const usuario = await Usuario.findByPk(req.params.id);
        if (!usuario)
            return res.status(404).json({ mensaje: 'Usuario no encontrado' });

        if (req.usuario.rol === 'admin_empresa' && usuario.empresa_id !== req.usuario.empresa_id)
            return res.status(403).json({ mensaje: 'Acceso denegado' });

        await usuario.update({ activo: false });
        res.json({ mensaje: 'Usuario desactivado correctamente' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

module.exports = { listar, obtener, crear, actualizar, eliminar };
