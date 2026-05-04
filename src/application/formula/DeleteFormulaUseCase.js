// src/application/formula/DeleteFormulaUseCase.js
class DeleteFormulaUseCase {
    constructor(formulaRepository) {
        this.formulaRepository = formulaRepository;
    }

    async execute(codigo) {
        const exists = await this.formulaRepository.getByCodigo(codigo);
        if (!exists) throw new Error(`Fórmula "${codigo}" no encontrada`);
        return await this.formulaRepository.delete(codigo);
    }
}

module.exports = DeleteFormulaUseCase;
