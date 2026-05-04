// src/infrastructure/http/express/routes/analisisRoutes.js
const express            = require('express');
const router             = express.Router();
const AnalisisController = require('../controllers/AnalisisController');

router.post('/',          AnalisisController.generarAnalisis);
router.get('/',           AnalisisController.consultarHistorialAnalisis);
router.get('/:cedula',    AnalisisController.consultarAnalisis);

module.exports = router;
