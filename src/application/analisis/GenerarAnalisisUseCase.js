// src/application/analisis/GenerarAnalisisUseCase.js
const CalculadoraService = require('../../domain/analisis/CalculadoraService');

class GenerarAnalisisUseCase {
    /**
     * @param {import('../../domain/analisis/IAnalisisRepository')} analisisRepository
     */
    constructor(analisisRepository) {
        this.analisisRepository = analisisRepository;
    }

    async execute({ cedula, nombre, monto }) {
        if (!cedula || !nombre || !monto || monto <= 0) {
            throw new Error('Cédula, nombre y monto son obligatorios (monto > 0)');
        }

        const formulas      = await this.analisisRepository.getActiveFormulas();
        const cooperativas  = await this.analisisRepository.getCooperativasConFechaCorte();
        const fechaConsulta = new Date();
        const resultados    = [];

        for (const coop of cooperativas) {
            const { _id: ruc, maxFecha, segmento } = coop;
            const razon_social =
                (coop.razon_social  && coop.razon_social  !== 'Sin nombre') ? coop.razon_social  :
                (coop.RAZON_SOCIAL  && coop.RAZON_SOCIAL  !== 'Sin nombre') ? coop.RAZON_SOCIAL  :
                coop.nombre || coop.Razon_Social || 'Sin nombre';

            const mapaSaldos = await this.analisisRepository.getSaldosPorRucYFecha(ruc, maxFecha);
            if (Object.keys(mapaSaldos).length === 0) continue;

            const indicadores = [];
            let scoreTotal = 0;

            for (const formula of formulas) {
                if (!formula.FORMULA) continue;

                const { resultado, formulaEvaluada, formulaOriginal } =
                    CalculadoraService.evaluarFormulaConTrazabilidad(formula.FORMULA, mapaSaldos);

                const puntaje = CalculadoraService.calcularPuntaje(resultado, formula.CODIGO_FORMULA);

                indicadores.push({
                    codigo:              formula.CODIGO_FORMULA,
                    nombre:              formula.NOMBRE_FORMULA,
                    valor:               parseFloat(resultado.toFixed(4)),
                    puntaje,
                    formula_original:    formulaOriginal,
                    formula_evaluada:    formulaEvaluada,
                    cuentas_usadas:      Object.keys(mapaSaldos).filter(c =>
                                            formulaOriginal && formulaOriginal.includes(String(c))),
                    resultado_calculado: resultado,
                    expresion_evaluada:  formulaEvaluada
                });
                scoreTotal += puntaje;
            }

            if (indicadores.length > 0) {
                resultados.push({
                    ruc,
                    razon_social,
                    segmento: segmento || 'General',
                    indicadores,
                    score_total: parseFloat(scoreTotal.toFixed(2)),
                    fecha_corte: maxFecha
                });
            }
        }

        resultados.sort((a, b) => b.score_total - a.score_total);
        const ranking = resultados.map((r, index) => ({ posicion: index + 1, ...r }));

        // Persistir siempre en analisis_inversion para mantener historial por solicitud.
        await this.analisisRepository.guardarAnalisis({
            cedula,
            nombre,
            monto_inversion: monto,
            fecha_consulta:  fechaConsulta,
            ranking_cooperativas: ranking,
            total_cooperativas:   ranking.length
        });

        // Persistencia complementaria por cooperativa (si falla, no rompe la creación principal).
        try {
            await this.analisisRepository.guardarAnalisisSeparado(
                { cedula, nombre, monto_inversion: monto, fecha_consulta: fechaConsulta },
                resultados
            );
        } catch {
            // Se ignora para no afectar el guardado principal del análisis.
        }

        return {
            usuario:  { cedula, nombre, monto_inversion: parseFloat(monto) },
            metadata: { fecha_consulta: fechaConsulta, total_cooperativas: ranking.length, total_formulas: formulas.length },
            ranking:  ranking.slice(0, 20)
        };
    }
}

module.exports = GenerarAnalisisUseCase;
