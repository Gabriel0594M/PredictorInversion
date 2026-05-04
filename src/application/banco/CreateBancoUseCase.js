// src/application/banco/CreateBancoUseCase.js
const Banco = require('../../domain/banco/Banco');

class CreateBancoUseCase {
    constructor(bancoRepository) {
        this.bancoRepository = bancoRepository;
    }

    async execute(data) {
        const banco = new Banco(data);
        banco.validate();
        return await this.bancoRepository.create(banco);
    }
}

module.exports = CreateBancoUseCase;
