// src/application/user/GetUserByIdUseCase.js
class GetUserByIdUseCase {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }

    async execute(id) {
        const user = await this.userRepository.getById(id);
        if (!user) throw new Error('Usuario no encontrado');
        return user;
    }
}

module.exports = GetUserByIdUseCase;
