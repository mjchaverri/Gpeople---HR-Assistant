const express = require('express');
const router = express.Router();
const { listar, obtener, crear, actualizar, eliminar } = require('../controllers/usuarioController');
const { verificarToken, soloRoles } = require('../middlewares/authMiddleware');

router.use(verificarToken);

router.get('/', soloRoles('super_admin', 'admin_empresa'), listar);
router.get('/:id', soloRoles('super_admin', 'admin_empresa', 'colaborador'), obtener);
router.post('/', soloRoles('super_admin', 'admin_empresa'), crear);
router.put('/:id', soloRoles('super_admin', 'admin_empresa', 'colaborador'), actualizar);
router.delete('/:id', soloRoles('super_admin', 'admin_empresa'), eliminar);

module.exports = router;
