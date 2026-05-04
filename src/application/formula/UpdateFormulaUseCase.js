// src/application/formula/UpdateFormulaUseCase.js
class UpdateFormulaUseCase {
    constructor(formulaRepository) {
        this.formulaRepository = formulaRepository;
    }

    async execute(codigo, data) {
        const exists = await this.formulaRepository.getByCodigo(codigo);
        if (!exists) throw new Error(`Fórmula "${codigo}" no encontrada`);

        // No se permite cambiar el código
        const updateData = { ...data };
        delete updateData.CODIGO_FORMULA;

        return await this.formulaRepository.update(codigo, updateData);
    }
}

module.exports = UpdateFormulaUseCase;
