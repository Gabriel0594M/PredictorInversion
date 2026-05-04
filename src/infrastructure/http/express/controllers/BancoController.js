// src/infrastructure/http/express/controllers/BancoController.js
const GetAllBancosUseCase   = require('../../../../application/banco/GetAllBancosUseCase');
const GetBancoByIdUseCase   = require('../../../../application/banco/GetBancoByIdUseCase');
const CreateBancoUseCase    = require('../../../../application/banco/CreateBancoUseCase');
const UpdateBancoUseCase    = require('../../../../application/banco/UpdateBancoUseCase');
const DeleteBancoUseCase    = require('../../../../application/banco/DeleteBancoUseCase');
const MongoBancoRepository  = require('../../../persistence/mongoose/repositories/MongoBancoRepository');

const repo = new MongoBancoRepository();

const getAll = async (req, res) => {
    try {
        const bancos = await new GetAllBancosUseCase(repo).execute();
        res.status(200).json(bancos);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener bancos', error: error.message });
    }
};

const getById = async (req, res) => {
    try {
        const banco = await new GetBancoByIdUseCase(repo).execute(req.params.id);
        res.status(200).json(banco);
    } catch (error) {
        const status = error.message === 'Banco no encontrado' ? 404 : 500;
        res.status(status).json({ message: error.message });
    }
};

const create = async (req, res) => {
    try {
        const banco = await new CreateBancoUseCase(repo).execute(req.body);
        res.status(201).json({ message: 'Banco creado exitosamente', banco });
    } catch (error) {
        const status = error.message.includes('obligatorio') || error.message.includes('debe') ? 400 : 500;
        res.status(status).json({ message: error.message });
    }
};

const update = async (req, res) => {
    try {
        const banco = await new UpdateBancoUseCase(repo).execute(req.params.id, req.body);
        res.status(200).json({ message: 'Banco actualizado exitosamente', banco });
    } catch (error) {
        const status = error.message === 'Banco no encontrado' ? 404 : 500;
        res.status(status).json({ message: error.message });
    }
};

const remove = async (req, res) => {
    try {
        await new DeleteBancoUseCase(repo).execute(req.params.id);
        res.status(200).json({ message: 'Banco eliminado exitosamente' });
    } catch (error) {
        const status = error.message === 'Banco no encontrado' ? 404 : 500;
        res.status(status).json({ message: error.message });
    }
};

module.exports = { getAll, getById, create, update, delete: remove };
