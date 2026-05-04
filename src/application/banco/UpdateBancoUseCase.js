// src/application/banco/UpdateBancoUseCase.js
class UpdateBancoUseCase {
    constructor(bancoRepository) {
        this.bancoRepository = bancoRepository;
    }

    async execute(id, data) {
        const exists = await this.bancoRepository.getById(id);
        if (!exists) throw new Error('Banco no encontrado');

        const updateData = {};
        if (data.name_banco)      updateData.name_banco      = data.name_banco;
        if (data.direction_banco) updateData.direction_banco = data.direction_banco;
        if (data.createdAt)       updateData.createdAt       = data.createdAt;
        updateData.updatedAt = new Date();

        return await this.bancoRepository.update(id, updateData);
    }
}

module.exports = UpdateBancoUseCase;
