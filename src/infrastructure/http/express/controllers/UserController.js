// src/infrastructure/http/express/controllers/UserController.js
const GetAllUsersUseCase   = require('../../../../application/user/GetAllUsersUseCase');
const GetUserByIdUseCase   = require('../../../../application/user/GetUserByIdUseCase');
const CreateUserUseCase    = require('../../../../application/user/CreateUserUseCase');
const UpdateUserUseCase    = require('../../../../application/user/UpdateUserUseCase');
const DeleteUserUseCase    = require('../../../../application/user/DeleteUserUseCase');
const MongoUserRepository  = require('../../../persistence/mongoose/repositories/MongoUserRepository');

const repo = new MongoUserRepository();

const getAll = async (req, res) => {
    try {
        const users = await new GetAllUsersUseCase(repo).execute();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener usuarios', error: error.message });
    }
};

const getById = async (req, res) => {
    try {
        const user = await new GetUserByIdUseCase(repo).execute(req.params.id);
        res.status(200).json(user);
    } catch (error) {
        const status = error.message === 'Usuario no encontrado' ? 404 : 500;
        res.status(status).json({ message: error.message });
    }
};

const create = async (req, res) => {
    try {
        const user = await new CreateUserUseCase(repo).execute(req.body);
        res.status(201).json({ message: 'Usuario creado exitosamente', user });
    } catch (error) {
        const status = error.message.includes('obligatorio') || error.message.includes('debe') ? 400 : 500;
        res.status(status).json({ message: error.message });
    }
};

const update = async (req, res) => {
    try {
        const user = await new UpdateUserUseCase(repo).execute(req.params.id, req.body);
        res.status(200).json({ message: 'Usuario actualizado exitosamente', user });
    } catch (error) {
        const status = error.message === 'Usuario no encontrado' ? 404 : 500;
        res.status(status).json({ message: error.message });
    }
};

const remove = async (req, res) => {
    try {
        await new DeleteUserUseCase(repo).execute(req.params.id);
        res.status(200).json({ message: 'Usuario eliminado exitosamente' });
    } catch (error) {
        const status = error.message === 'Usuario no encontrado' ? 404 : 500;
        res.status(status).json({ message: error.message });
    }
};

module.exports = { getAll, getById, create, update, delete: remove };
