const express = require('express');
const router = express.Router();
const { generarLink, invitarEmails, listar, revocar } = require('../controllers/invitacionController');
const { verificarToken, soloRoles } = require('../middlewares/authMiddleware');

router.use(verificarToken);

router.get('/', soloRoles('super_admin', 'admin_empresa'), listar);
router.post('/generar-link', soloRoles('super_admin', 'admin_empresa'), generarLink);
router.post('/invitar-emails', soloRoles('super_admin', 'admin_empresa'), invitarEmails);
router.delete('/:id', soloRoles('super_admin', 'admin_empresa'), revocar);

module.exports = router;
