const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { listar, subir, toggleActivo, eliminar } = require('../controllers/documentoChatbotController');
const { verificarToken, soloRoles } = require('../middlewares/authMiddleware');

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/documentos/'),
    filename: (req, file, cb) => {
        const nombre = `${Date.now()}-${file.originalname.replace(/\s+/g, '_')}`;
        cb(null, nombre);
    }
});

const upload = multer({
    storage,
    fileFilter: (req, file, cb) => {
        if (file.mimetype !== 'application/pdf')
            return cb(new Error('Solo se permiten archivos PDF'));
        cb(null, true);
    },
    limits: { fileSize: 20 * 1024 * 1024 }  // 20 MB
});

router.use(verificarToken);

router.get('/', soloRoles('super_admin', 'admin_empresa'), listar);
router.post('/', soloRoles('super_admin', 'admin_empresa'), upload.single('pdf'), subir);
router.put('/:id/toggle', soloRoles('super_admin', 'admin_empresa'), toggleActivo);
router.delete('/:id', soloRoles('super_admin', 'admin_empresa'), eliminar);

module.exports = router;
