// src/infrastructure/http/express/routes/bancoRoutes.js
const express         = require('express');
const router          = express.Router();
const BancoController = require('../controllers/BancoController');

router.get('/',    BancoController.getAll);
router.get('/:id', BancoController.getById);
router.post('/',   BancoController.create);
router.put('/:id', BancoController.update);
router.delete('/:id', BancoController.delete);

module.exports = router;
