// src/infrastructure/http/express/routes/transaccionalRoutes.js
const express                  = require('express');
const router                   = express.Router();
const TransaccionalController  = require('../controllers/TransaccionalController');

router.get('/',    TransaccionalController.getAll);
router.get('/:id', TransaccionalController.getById);
router.post('/',   TransaccionalController.create);
router.put('/:id', TransaccionalController.update);
router.delete('/:id', TransaccionalController.delete);

module.exports = router;
