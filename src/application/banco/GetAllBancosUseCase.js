// src/application/banco/GetAllBancosUseCase.js
class GetAllBancosUseCase {
    constructor(bancoRepository) {
        this.bancoRepository = bancoRepository;
    }

    async execute() {
        return await this.bancoRepository.getAll();
    }
}

module.exports = GetAllBancosUseCase;
