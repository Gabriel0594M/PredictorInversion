// src/application/user/CreateUserUseCase.js
const User = require('../../domain/user/User');

class CreateUserUseCase {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }

    async execute(data) {
        const user = new User(data);
        user.validate();
        return await this.userRepository.create(user);
    }
}

module.exports = CreateUserUseCase;
