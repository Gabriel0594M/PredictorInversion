// src/infrastructure/http/express/controllers/FormulaController.js
const GetAllFormulasUseCase      = require('../../../../application/formula/GetAllFormulasUseCase');
const GetFormulaPorCodigoUseCase = require('../../../../application/formula/GetFormulaPorCodigoUseCase');
const CreateFormulaUseCase       = require('../../../../application/formula/CreateFormulaUseCase');
const UpdateFormulaUseCase       = require('../../../../application/formula/UpdateFormulaUseCase');
const DeleteFormulaUseCase       = require('../../../../application/formula/DeleteFormulaUseCase');
const MongoFormulaRepository     = require('../../../persistence/mongoose/repositories/MongoFormulaRepository');

const repo = new MongoFormulaRepository();

const obtenerFormulas = async (req, res) => {
    try {
        const formulas = await new GetAllFormulasUseCase(repo).execute();
        res.status(200).json({ success: true, count: formulas.length, data: formulas });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error del servidor' });
    }
};

const obtenerFormulaPorCodigo = async (req, res) => {
    try {
        const formula = await new GetFormulaPorCodigoUseCase(repo).execute(req.params.codigo);
        res.status(200).json({ success: true, data: formula });
    } catch (error) {
        const status = error.message.includes('no encontrada') ? 404 : 500;
        res.status(status).json({ success: false, message: error.message });
    }
};

const crearFormula = async (req, res) => {
    try {
        const formula = await new CreateFormulaUseCase(repo).execute(req.body);
        res.status(201).json({ success: true, message: 'Fórmula creada exitosamente', data: formula });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ success: false, message: 'El código de fórmula ya existe' });
        }
        if (error.name === 'ValidationError') {
            const mensajes = Object.values(error.errors).map(e => e.message);
            return res.status(400).json({ success: false, message: 'Error de validación', errors: mensajes });
        }
        const status = error.message.includes('obligatorio') ? 400 : 500;
        res.status(status).json({ success: false, message: error.message });
    }
};

const actualizarFormula = async (req, res) => {
    try {
        const formula = await new UpdateFormulaUseCase(repo).execute(req.params.codigo, req.body);
        res.status(200).json({ success: true, message: 'Fórmula actualizada exitosamente', data: formula });
    } catch (error) {
        const status = error.message.includes('no encontrada') ? 404 : 500;
        res.status(status).json({ success: false, message: error.message });
    }
};

const eliminarFormula = async (req, res) => {
    try {
        await new DeleteFormulaUseCase(repo).execute(req.params.codigo);
        res.status(200).json({ success: true, message: 'Fórmula eliminada exitosamente' });
    } catch (error) {
        const status = error.message.includes('no encontrada') ? 404 : 500;
        res.status(status).json({ success: false, message: error.message });
    }
};

module.exports = { obtenerFormulas, obtenerFormulaPorCodigo, crearFormula, actualizarFormula, eliminarFormula };
