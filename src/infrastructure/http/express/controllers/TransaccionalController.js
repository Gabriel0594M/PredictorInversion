// src/infrastructure/http/express/controllers/TransaccionalController.js
const mongoose = require('mongoose');
const GetAllTransaccionalUseCase    = require('../../../../application/transaccional/GetAllTransaccionalUseCase');
const GetTransaccionalByIdUseCase   = require('../../../../application/transaccional/GetTransaccionalByIdUseCase');
const CreateTransaccionalUseCase    = require('../../../../application/transaccional/CreateTransaccionalUseCase');
const UpdateTransaccionalUseCase    = require('../../../../application/transaccional/UpdateTransaccionalUseCase');
const DeleteTransaccionalUseCase    = require('../../../../application/transaccional/DeleteTransaccionalUseCase');
const MongoTransaccionalRepository  = require('../../../persistence/mongoose/repositories/MongoTransaccionalRepository');

const repo = new MongoTransaccionalRepository();

const getAll = async (req, res) => {
    try {
        const { page, limit, ruc, segmento, fechaDesde, fechaHasta, saldoMin, saldoMax } = req.query;
        const result = await new GetAllTransaccionalUseCase(repo).execute(page, limit, {
            ruc, segmento, fechaDesde, fechaHasta, saldoMin, saldoMax
        });
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener registros transaccionales', error: error.message });
    }
};

const getById = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: 'ID de registro no válido' });
        }
        const registro = await new GetTransaccionalByIdUseCase(repo).execute(req.params.id);
        res.status(200).json(registro);
    } catch (error) {
        const status = error.message.includes('no encontrado') ? 404 : 500;
        res.status(status).json({ message: error.message });
    }
};

const create = async (req, res) => {
    try {
        const registro = await new CreateTransaccionalUseCase(repo).execute(req.body);
        res.status(201).json({ message: 'Registro transaccional creado exitosamente', data: registro });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ message: 'Ya existe un registro con este RUC' });
        }
        const status = error.message.includes('obligatorio') || error.message.includes('debe') ? 400 : 500;
        res.status(status).json({ message: error.message });
    }
};

const update = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: 'ID de registro no válido' });
        }
        const registro = await new UpdateTransaccionalUseCase(repo).execute(req.params.id, req.body);
        res.status(200).json({ message: 'Registro transaccional actualizado exitosamente', data: registro });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ message: 'El RUC ya está registrado en otro documento' });
        }
        const status = error.message.includes('no encontrado') ? 404 : 500;
        res.status(status).json({ message: error.message });
    }
};

const remove = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: 'ID de registro no válido' });
        }
        await new DeleteTransaccionalUseCase(repo).execute(req.params.id);
        res.status(200).json({ message: 'Registro transaccional eliminado exitosamente' });
    } catch (error) {
        const status = error.message.includes('no encontrado') ? 404 : 500;
        res.status(status).json({ message: error.message });
    }
};

module.exports = { getAll, getById, create, update, delete: remove };
