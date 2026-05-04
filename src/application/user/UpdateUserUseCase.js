// src/application/user/UpdateUserUseCase.js
class UpdateUserUseCase {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }

    async execute(id, data) {
        const exists = await this.userRepository.getById(id);
        if (!exists) throw new Error('Usuario no encontrado');

        const updateData = {};
        if (data.name)      updateData.name      = data.name;
        if (data.email)     updateData.email     = data.email;
        if (data.createdAt) updateData.createdAt = data.createdAt;
        updateData.updatedAt = new Date();

        return await this.userRepository.update(id, updateData);
    }
}

module.exports = UpdateUserUseCase;
