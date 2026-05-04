// src/application/user/DeleteUserUseCase.js
class DeleteUserUseCase {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }

    async execute(id) {
        const exists = await this.userRepository.getById(id);
        if (!exists) throw new Error('Usuario no encontrado');
        return await this.userRepository.delete(id);
    }
}

module.exports = DeleteUserUseCase;
