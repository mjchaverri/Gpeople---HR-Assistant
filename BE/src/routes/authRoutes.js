const express = require('express');
const router = express.Router();
const { login, registro, validarInvitacion, perfil } = require('../controllers/authController');
const { verificarToken } = require('../middlewares/authMiddleware');

router.post('/login', login);
router.post('/registro', registro);
router.get('/validar-invitacion/:token', validarInvitacion);
router.get('/me', verificarToken, perfil);

module.exports = router;
