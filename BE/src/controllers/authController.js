const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { Usuario, Invitacion, Empresa, Departamento } = require('../models');

const generarToken = (usuario) => {
    return jwt.sign(
        { id: usuario.id, rol: usuario.rol, empresa_id: usuario.empresa_id },
        process.env.JWT_SECRET,
        { expiresIn: '8h' }
    );
};

// POST /auth/login
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password)
            return res.status(400).json({ mensaje: 'Email y contraseña son requeridos' });

        const usuario = await Usuario.findOne({ where: { email, activo: true } });
        if (!usuario)
            return res.status(401).json({ mensaje: 'Credenciales inválidas' });

        const passwordValida = await bcrypt.compare(password, usuario.password_hash);
        if (!passwordValida)
            return res.status(401).json({ mensaje: 'Credenciales inválidas' });

        const token = generarToken(usuario);

        res.json({
            token,
            usuario: {
                id: usuario.id,
                nombre: usuario.nombre,
                email: usuario.email,
                rol: usuario.rol,
                empresa_id: usuario.empresa_id,
                departamento_id: usuario.departamento_id
            }
        });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

// POST /auth/registro  (requiere token de invitación válido)
const registro = async (req, res) => {
    try {
        const { nombre, email, password, token_invitacion, departamento_id } = req.body;

        if (!nombre || !email || !password || !token_invitacion)
            return res.status(400).json({ mensaje: 'Todos los campos son requeridos' });

        const invitacion = await Invitacion.findOne({
            where: { token: token_invitacion, usado: false }
        });

        if (!invitacion)
            return res.status(400).json({ mensaje: 'Invitación inválida o ya utilizada' });

        if (new Date() > new Date(invitacion.expires_at))
            return res.status(400).json({ mensaje: 'La invitación ha expirado' });

        // Si la invitación es personal, el email debe coincidir
        if (invitacion.email && invitacion.email !== email)
            return res.status(400).json({ mensaje: 'Este email no corresponde a la invitación' });

        const emailExiste = await Usuario.findOne({ where: { email } });
        if (emailExiste)
            return res.status(400).json({ mensaje: 'El email ya está registrado' });

        const password_hash = await bcrypt.hash(password, 10);

        const nuevoUsuario = await Usuario.create({
            empresa_id: invitacion.empresa_id,
            departamento_id: departamento_id || null,
            nombre,
            email,
            password_hash,
            rol: 'colaborador'
        });

        await invitacion.update({ usado: true });

        const tokenJWT = generarToken(nuevoUsuario);

        res.status(201).json({
            token: tokenJWT,
            usuario: {
                id: nuevoUsuario.id,
                nombre: nuevoUsuario.nombre,
                email: nuevoUsuario.email,
                rol: nuevoUsuario.rol,
                empresa_id: nuevoUsuario.empresa_id,
                departamento_id: nuevoUsuario.departamento_id
            }
        });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

// GET /auth/validar-invitacion/:token
const validarInvitacion = async (req, res) => {
    try {
        const { token } = req.params;

        const invitacion = await Invitacion.findOne({
            where: { token, usado: false },
            include: [{ model: Empresa, as: 'empresa', attributes: ['id', 'nombre', 'logo_url'] }]
        });

        if (!invitacion)
            return res.status(400).json({ valida: false, mensaje: 'Invitación inválida o ya utilizada' });

        if (new Date() > new Date(invitacion.expires_at))
            return res.status(400).json({ valida: false, mensaje: 'La invitación ha expirado' });

        const departamentos = await Departamento.findAll({
            where: { empresa_id: invitacion.empresa_id, activo: true },
            attributes: ['id', 'nombre']
        });

        res.json({
            valida: true,
            empresa: invitacion.empresa,
            email_sugerido: invitacion.email || null,
            departamentos
        });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

// GET /auth/me
const perfil = async (req, res) => {
    try {
        const usuario = await Usuario.findByPk(req.usuario.id, {
            attributes: { exclude: ['password_hash'] },
            include: [
                { model: Empresa, as: 'empresa', attributes: ['id', 'nombre', 'logo_url'] },
                { model: Departamento, as: 'departamento', attributes: ['id', 'nombre'] }
            ]
        });

        if (!usuario)
            return res.status(404).json({ mensaje: 'Usuario no encontrado' });

        res.json(usuario);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
};

module.exports = { login, registro, validarInvitacion, perfil };
