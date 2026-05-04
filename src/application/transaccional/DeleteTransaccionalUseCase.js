// src/application/transaccional/DeleteTransaccionalUseCase.js
class DeleteTransaccionalUseCase {
    constructor(transaccionalRepository) {
        this.transaccionalRepository = transaccionalRepository;
    }

    async execute(id) {
        const exists = await this.transaccionalRepository.getById(id);
        if (!exists) throw new Error('Registro transaccional no encontrado');
        return await this.transaccionalRepository.delete(id);
    }
}

module.exports = DeleteTransaccionalUseCase;
