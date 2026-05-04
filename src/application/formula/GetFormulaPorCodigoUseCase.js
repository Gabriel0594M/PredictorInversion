// src/application/formula/GetFormulaPorCodigoUseCase.js
class GetFormulaPorCodigoUseCase {
    constructor(formulaRepository) {
        this.formulaRepository = formulaRepository;
    }

    async execute(codigo) {
        const formula = await this.formulaRepository.getByCodigo(codigo);
        if (!formula) throw new Error(`Fórmula "${codigo}" no encontrada`);
        return formula;
    }
}

module.exports = GetFormulaPorCodigoUseCase;
