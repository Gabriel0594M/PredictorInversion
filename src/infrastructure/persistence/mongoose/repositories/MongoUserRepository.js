// src/infrastructure/persistence/mongoose/repositories/MongoUserRepository.js
const IUserRepository = require('../../../../domain/user/IUserRepository');
const UserModel       = require('../models/UserModel');

class MongoUserRepository extends IUserRepository {

    async getAll() {
        return await UserModel.find();
    }

    async getById(id) {
        return await UserModel.findOne({ id });
    }

    async create(userData) {
        const user = new UserModel(userData);
        return await user.save();
    }

    async update(id, userData) {
        return await UserModel.findOneAndUpdate(
            { id },
            { $set: userData },
            { new: true, runValidators: true, lean: true }
        );
    }

    async delete(id) {
        return await UserModel.findOneAndDelete({ id });
    }
}

module.exports = MongoUserRepository;
