// src/application/banco/GetBancoByIdUseCase.js
class GetBancoByIdUseCase {
    constructor(bancoRepository) {
        this.bancoRepository = bancoRepository;
    }

    async execute(id) {
        const banco = await this.bancoRepository.getById(id);
        if (!banco) throw new Error('Banco no encontrado');
        return banco;
    }
}

module.exports = GetBancoByIdUseCase;
