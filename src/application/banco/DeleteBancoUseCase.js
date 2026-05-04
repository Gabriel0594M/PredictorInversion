// src/application/banco/DeleteBancoUseCase.js
class DeleteBancoUseCase {
    constructor(bancoRepository) {
        this.bancoRepository = bancoRepository;
    }

    async execute(id) {
        const exists = await this.bancoRepository.getById(id);
        if (!exists) throw new Error('Banco no encontrado');
        return await this.bancoRepository.delete(id);
    }
}

module.exports = DeleteBancoUseCase;
