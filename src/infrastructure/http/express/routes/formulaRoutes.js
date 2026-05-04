// src/infrastructure/http/express/routes/formulaRoutes.js
const express           = require('express');
const router            = express.Router();
const FormulaController = require('../controllers/FormulaController');

router.get('/',          FormulaController.obtenerFormulas);
router.get('/:codigo',   FormulaController.obtenerFormulaPorCodigo);
router.post('/',         FormulaController.crearFormula);
router.put('/:codigo',   FormulaController.actualizarFormula);
router.delete('/:codigo', FormulaController.eliminarFormula);

module.exports = router;
