const jwt = require('jsonwebtoken');

const verificarToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer <token>

    if (!token)
        return res.status(401).json({ mensaje: 'Token requerido' });

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        req.usuario = payload; // { id, rol, empresa_id }
        next();
    } catch {
        return res.status(401).json({ mensaje: 'Token inválido o expirado' });
    }
};

const soloRoles = (...roles) => (req, res, next) => {
    if (!roles.includes(req.usuario.rol))
        return res.status(403).json({ mensaje: 'No tienes permisos para esta acción' });
    next();
};

module.exports = { verificarToken, soloRoles };
